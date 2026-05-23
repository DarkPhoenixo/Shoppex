import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Lock, LogOut } from 'lucide-react';
import { authApi, productApi } from '../services/api';
import ProductForm, { getEmptyProductForm } from '../components/admin/ProductForm';
import AdminProductTable from '../components/admin/AdminProductTable';
import ConfirmModal from '../components/ui/ConfirmModal';
import { ProductGridSkeleton } from '../components/ui/Skeleton';
import Button from '../components/ui/Button';
import { formatPrice } from '../utils/format';

const formToPayload = (form) => ({
  name: form.name.trim(),
  category: form.category,
  unit: form.unit.trim(),
  price: Number(form.price),
  description: form.description.trim(),
  inStock: form.inStock,
  quantityAvailable: Number(form.quantityAvailable) || 0,
  featured: form.featured,
  image: form.image.trim(),
  tags: form.tags
    ? form.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
    : [],
});

const productToForm = (product) => ({
  name: product.name,
  category: product.category,
  unit: product.unit,
  price: String(product.price),
  description: product.description || '',
  inStock: product.inStock,
  quantityAvailable: product.quantityAvailable ?? 0,
  featured: product.featured,
  image: product.image || '',
  tags: (product.tags || []).join(', '),
});

export default function AdminPage() {
  const [token, setToken] = useState(localStorage.getItem('adminToken'));
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [loginLoading, setLoginLoading] = useState(false);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(getEmptyProductForm());
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState([]);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await productApi.getAll({ limit: 100, sort: 'name-asc' });
      setProducts(data.data || []);
    } catch {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchProducts();
  }, [token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginLoading(true);
    try {
      const { data } = await authApi.login(loginForm);
      localStorage.setItem('adminToken', data.token);
      setToken(data.token);
      toast.success('Welcome, admin!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoginLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    setToken(null);
    setEditingId(null);
    setForm(getEmptyProductForm());
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const resetForm = () => {
    setForm(getEmptyProductForm());
    setEditingId(null);
    setErrors([]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);
    const payload = formToPayload(form);

    try {
      if (editingId) {
        await productApi.update(editingId, payload);
        toast.success('Product updated');
      } else {
        await productApi.create(payload);
        toast.success('Product added');
      }
      resetForm();
      fetchProducts();
    } catch (err) {
      const apiErrors = err.response?.data?.errors;
      if (apiErrors) setErrors(apiErrors);
      toast.error(err.response?.data?.message || 'Save failed');
    }
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setForm(productToForm(product));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await productApi.delete(deleteTarget._id);
      toast.success('Product deleted');
      if (editingId === deleteTarget._id) resetForm();
      fetchProducts();
    } catch {
      toast.error('Delete failed');
    } finally {
      setDeleteTarget(null);
    }
  };

  const toggleStock = async (product) => {
    try {
      await productApi.update(product._id, { inStock: !product.inStock });
      toast.success(`Marked as ${!product.inStock ? 'in stock' : 'out of stock'}`);
      fetchProducts();
    } catch {
      toast.error('Could not update stock');
    }
  };

  const toggleFeatured = async (product) => {
    try {
      await productApi.update(product._id, { featured: !product.featured });
      toast.success(product.featured ? 'Removed from featured' : 'Marked as featured');
      fetchProducts();
    } catch {
      toast.error('Could not update featured status');
    }
  };

  if (!token) {
    return (
      <div className="mx-auto max-w-md">
        <div className="glass-panel rounded-2xl p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-brand-100 p-3 text-brand-700">
              <Lock className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Admin Login</h1>
              <p className="text-sm text-surface-900/60">Manage inventory securely</p>
            </div>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                className="w-full rounded-xl border border-brand-100 px-4 py-2.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="password" className="mb-1 block text-sm font-medium">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                className="w-full rounded-xl border border-brand-100 px-4 py-2.5 text-sm"
              />
            </div>
            <button type="submit" className="btn-primary w-full" disabled={loginLoading}>
              {loginLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          <p className="mt-4 text-center text-xs text-surface-900/50">
            Default credentials are in backend/.env.example
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="section-title">Admin Dashboard</h1>
          <p className="section-subtitle">Add, edit, and manage your store inventory.</p>
        </div>
        <Button variant="secondary" type="button" onClick={logout}>
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Total Products', value: products.length },
          { label: 'In Stock', value: products.filter((p) => p.inStock).length },
          { label: 'Featured', value: products.filter((p) => p.featured).length },
        ].map((stat) => (
          <div key={stat.label} className="glass-panel rounded-2xl p-4 text-center">
            <p className="text-2xl font-bold text-brand-700">{stat.value}</p>
            <p className="text-sm text-surface-900/60">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <ProductForm
            form={form}
            errors={errors}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onReset={resetForm}
            submitLabel={editingId ? 'Update Product' : 'Add Product'}
          />
        </div>

        <div className="lg:col-span-3">
          <h3 className="mb-4 text-lg font-bold">All Products ({products.length})</h3>
          {loading ? (
            <ProductGridSkeleton count={4} />
          ) : (
            <AdminProductTable
              products={products}
              onEdit={handleEdit}
              onDelete={setDeleteTarget}
              onToggleStock={toggleStock}
              onToggleFeatured={toggleFeatured}
            />
          )}
        </div>
      </div>

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete product?"
        message={
          deleteTarget
            ? `This will permanently remove "${deleteTarget.name}" (${formatPrice(deleteTarget.price)}).`
            : ''
        }
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
        danger
      />
    </div>
  );
}
