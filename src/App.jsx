import axios from 'axios'
import { useEffect, useState } from 'react'

const style = document.createElement('style')
style.innerHTML = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Cairo:wght@400;700;900&display=swap');
* { font-family: 'Cairo', sans-serif; }
@keyframes fadeUp { from { opacity:0; transform: translateY(30px) scale(0.95) } to { opacity:1; transform: translateY(0) scale(1) } }
@keyframes pop { 0%{ transform: scale(0.8) rotate(-1deg); opacity:0 } 100%{ transform: scale(1) rotate(0); opacity:1 } }
@keyframes arcPulse { 0%,100% { box-shadow: 0 0 20px #00D4FF, 0 0 40px #00D4FF, inset 0 0 20px #00D4FF } 50% { box-shadow: 0 0 5px #00D4FF, 0 0 15px #00D4FF, inset 0 0 5px #00D4FF } }
@keyframes scan { 0% { transform: translateY(-100%) } 100% { transform: translateY(400%) } }
@keyframes float { 0%,100%{ transform: translateY(0) } 50%{ transform: translateY(-8px) } }
@keyframes glowGold { 0%,100%{ box-shadow: 0 0 10px rgba(255,215,0,0.3) } 50%{ box-shadow: 0 0 25px rgba(255,215,0,0.7) } }
@keyframes hudBlink { 0%,100%{ opacity:1 } 50%{ opacity:0.3 } }
@keyframes splashZoom { 0%{ transform: scale(0.5); opacity:0 } 50%{ transform: scale(1.05); opacity:1 } 100%{ transform: scale(1); opacity:1 } }
@keyframes splashOut { to { opacity:0; transform: scale(1.2); visibility:hidden } }
@keyframes loadBar { 0%{ width:0% } 100%{ width:100% } }
@keyframes ringSpin { 0%{ transform: rotate(0deg) } 100%{ transform: rotate(360deg) } }
body { background: #05060A !important; }
.card { animation: fadeUp 0.6s cubic-bezier(0.2,0.9,0.3,1.2) both; transition: all 0.4s cubic-bezier(0.2,0.9,0.3,1.2); position: relative; overflow: hidden; backdrop-filter: blur(10px); }
.card::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; background: linear-gradient(90deg, transparent, #00D4FF, #FFD700, transparent); opacity:0; transition: 0.4s; }
.card:hover { transform: translateY(-10px) scale(1.03) rotate(-0.5deg); box-shadow: 0 20px 40px rgba(0,212,255,0.25), 0 0 0 1px rgba(255,215,0,0.4) !important; }
.card:hover::before { opacity:1; }
.card::after { content:''; position:absolute; top:0; left:0; width:100%; height:2px; background: linear-gradient(90deg, transparent, #00D4FF, transparent); animation: scan 3s linear infinite; opacity:0; }
.card:hover::after { opacity:0.6; }
.btn { transition: all 0.3s cubic-bezier(0.2,0.9,0.3,1.2); position: relative; overflow: hidden; letter-spacing: 0.5px; }
.btn::after { content:''; position:absolute; top:0; left:-100%; width:100%; height:100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent); transition: 0.5s; }
.btn:hover::after { left:100%; }
.btn:hover { transform: translateY(-2px) scale(1.04); box-shadow: 0 10px 25px rgba(0,212,255,0.4) !important; }
.btn:active { transform: scale(0.96); }
.modal { animation: pop 0.4s cubic-bezier(0.2,0.9,0.3,1.2); }
input, select, textarea { transition: all 0.3s ease; background: #0F111A !important; color: #fff !important; border: 1px solid #2A2E3F !important; }
input:focus, select:focus, textarea:focus { border-color: #00D4FF !important; box-shadow: 0 0 0 3px rgba(0,212,255,0.2), 0 0 20px rgba(0,212,255,0.3) !important; outline: none; transform: scale(1.01); }
input::placeholder { color: #6B7280; }
.arc { animation: arcPulse 2s ease-in-out infinite; }
.float { animation: float 3s ease-in-out infinite; }
.gold-glow { animation: glowGold 2.5s ease-in-out infinite; }
.blink { animation: hudBlink 1.5s ease-in-out infinite; }
.hud-title { font-family: 'Orbitron', sans-serif; letter-spacing: 2px; text-transform: uppercase; }
.splash { position:fixed; inset:0; z-index:9999; background: radial-gradient(600px 400px at 50% 40%, rgba(0,212,255,0.25), transparent), #05060A; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:18px; }
.splash-hide { animation: splashOut 0.8s ease forwards; }
.splash-logo { animation: splashZoom 0.8s cubic-bezier(0.2,0.9,0.3,1.2) both; }
.splash-ring { width:110px; height:110px; border-radius:50%; border:3px solid rgba(0,212,255,0.2); border-top-color:#00D4FF; border-right-color:#FFD700; animation: ringSpin 1s linear infinite; display:flex; align-items:center; justify-content:center; }
::-webkit-scrollbar { width: 8px; } ::-webkit-scrollbar-track { background: #0A0A0F; } ::-webkit-scrollbar-thumb { background: linear-gradient(#FFD700, #00D4FF); border-radius: 10px; }
`
if (!document.head.querySelector('style[data-stark]')) { style.setAttribute('data-stark','1'); document.head.appendChild(style) }

const API = 'https://stark-store-backend-production.up.railway.app/api'

const SOCIAL = {
  whatsapp: '201129425546',
  phone: '01129425546',
  facebook: 'https://www.facebook.com/share/1AVqpuN5hH/',
  instagram: 'https://www.instagram.com/hassanelnezamy?utm_source=qr&lqvp=NHZxczRybHV2bjcw',
  linkedin: 'https://www.linkedin.com/in/hassan-elnezamy-308889320?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  address: 'المحلة الكبرى - الغربية',
  hours: 'يوميا من 8 ص لـ 8 م',
}

function App() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCat, setSelectedCat] = useState(null)
  const [selectedVariant, setSelectedVariant] = useState({})
  const [cart, setCart] = useState([])
  const [showCheckout, setShowCheckout] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [orders, setOrders] = useState([])
  const [showOrders, setShowOrders] = useState(false)
  const [search, setSearch] = useState('')
  const [showAdmin, setShowAdmin] = useState(false)
  const [newCat, setNewCat] = useState('')
  const [parentId, setParentId] = useState('')
  const [newProd, setNewProd] = useState({ name: '', price: '', old_price: '', description: '', category_id: '', color: 'أسود', size: 'M', stock: 10, image: '' })
  const [openVariantFor, setOpenVariantFor] = useState(null)
  const [newVariant, setNewVariant] = useState({ color: 'أسود', size: 'M', price: '', stock: 10 })
  const [editingCatId, setEditingCatId] = useState(null)
  const [editCatName, setEditCatName] = useState('')
  const [editCatParentId, setEditCatParentId] = useState('')
  const [editingProdId, setEditingProdId] = useState(null)
  const [editProd, setEditProd] = useState({ name: '', price: '', old_price: '', description: '', category_id: '', image: '' })
  const [editingVariantId, setEditingVariantId] = useState(null)
  const [editVariant, setEditVariant] = useState({ color: '', size: '', price: '', stock: '' })
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'))
  const [token, setToken] = useState(() => localStorage.getItem('token') || '')
  const [showAuth, setShowAuth] = useState(false)
  const [authMode, setAuthMode] = useState('login')
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' })
  const isAdmin = user?.role === 'admin'
  const authHeaders = token ? { Authorization: `Bearer ${token}` } : {}
  const [myOrders, setMyOrders] = useState([])
  const [showMyOrders, setShowMyOrders] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [profileForm, setProfileForm] = useState({ name: '', email: '' })
  const [editingOrderId, setEditingOrderId] = useState(null)
  const [editOrder, setEditOrder] = useState({ name: '', phone: '', address: '', status: 'pending' })
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [showSplash, setShowSplash] = useState(true)
  const [splashLeaving, setSplashLeaving] = useState(false)
  const [showContact, setShowContact] = useState(false)
  const [contactForm, setContactForm] = useState({ name: '', phone: '', message: '', type: 'استفسار' })
  // ===== 3 - إدارة الاستفسارات =====
  const [inquiries, setInquiries] = useState([])
  const [showInquiries, setShowInquiries] = useState(false)
  const [replyText, setReplyText] = useState({})
  // ===== العميل يشوف رد الادمن =====
  const [myInquiries, setMyInquiries] = useState([])
  const [showMyInquiries, setShowMyInquiries] = useState(false)
  // ===== 4 - فاتورة مؤقتة =====
  const [showInvoice, setShowInvoice] = useState(false)
  const [invoiceOrder, setInvoiceOrder] = useState(null)

  useEffect(() => { if (token) axios.defaults.headers.common['Authorization'] = `Bearer ${token}` }, [token])
  useEffect(() => { if (user) setProfileForm({ name: user.name, email: user.email }) }, [user])
  useEffect(() => {
    const t1 = setTimeout(() => setSplashLeaving(true), 3400)
    const t2 = setTimeout(() => setShowSplash(false), 4200)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  const saveAuth = (u, t) => {
    setUser(u); setToken(t)
    localStorage.setItem('user', JSON.stringify(u))
    localStorage.setItem('token', t)
    axios.defaults.headers.common['Authorization'] = `Bearer ${t}`
    setShowAuth(false)
  }
  const handleAuth = async () => {
    try {
      const url = authMode === 'login' ? `${API}/login` : `${API}/register`
      const res = await axios.post(url, authForm)
      saveAuth(res.data.user, res.data.token)
      alert(authMode === 'login' ? `أهلا بيك يا ${res.data.user.name} ✅` : 'اتسجلت بنجاح ✅')
    } catch (e) { alert(e.response?.data?.message || 'الايميل او الباسورد غلط'); console.log(e) }
  }
  const logout = async () => {
    try { await axios.post(`${API}/logout`, {}, { headers: authHeaders }) } catch {}
    setUser(null); setToken(''); localStorage.removeItem('user'); localStorage.removeItem('token')
    delete axios.defaults.headers.common['Authorization']
    setShowAdmin(false); setShowOrders(false); setShowMyOrders(false); setShowProfile(false); setShowInquiries(false); setShowMyInquiries(false)
  }
  const fetchMyOrders = async () => {
    try { const res = await axios.get(`${API}/my-orders`, { headers: authHeaders }); setMyOrders(res.data); setShowMyOrders(true) } 
    catch { alert('لسه معملتش طلبات') }
  }
  const updateProfile = async () => {
    try {
      const res = await axios.put(`${API}/profile`, { name: profileForm.name }, { headers: authHeaders })
      const newUser = res.data.user || { ...user, name: profileForm.name }
      saveAuth(newUser, token); alert('اتعدل ✅'); setShowProfile(false)
    } catch { alert('مش قادر اعدل') }
  }
  const sendInquiry = async () => {
    if (!contactForm.name || !contactForm.phone || !contactForm.message) return alert('اكمل اسمك ورقمك والرسالة')
    try {
      await axios.post(`${API}/inquiries`, contactForm, { headers: authHeaders })
      alert('رسالتك اتبعتت ✅ هنرد عليك قريب')
      setContactForm({ name: '', phone: '', message: '', type: 'استفسار' })
      setShowContact(false)
    } catch (e) {
      const text = encodeURIComponent(`النوع: ${contactForm.type}\nالاسم: ${contactForm.name}\nالتليفون: ${contactForm.phone}\nالرسالة: ${contactForm.message}`)
      window.open(`https://wa.me/${SOCIAL.whatsapp}?text=${text}`, '_blank')
    }
  }
  const loadProducts = () => {
    axios.get(`${API}/products`).then(res => setProducts(res.data)).catch(err => console.log(err))
    axios.get(`${API}/categories`).then(res => setCategories(res.data)).catch(err => console.log('categories', err))
  }
  useEffect(() => { loadProducts() }, [])
  const handleImage = (e, isEdit = false) => {
    const file = e.target.files[0]; if (!file) return
    const reader = new FileReader()
    reader.onload = () => { if (isEdit) setEditProd(prev => ({ ...prev, image: reader.result })); else setNewProd(prev => ({ ...prev, image: reader.result })) }
    reader.readAsDataURL(file)
  }
  const needAdmin = () => { if (!user) { setShowAuth(true); setAuthMode('login'); return false } if (!isAdmin) { alert('دي للادمن بس ❌'); return false } return true }
  const deleteCategory = async (c) => {
    if (!needAdmin()) return
    const children = categories.filter(x => Number(x.parent_id) === Number(c.id))
    if (children.length > 0) { alert(`مش هينفع تمسح "${c.name}" ❌\nعشان تحته ${children.length} تصنيف فرعي`); return }
    const prodsInCat = products.filter(p => Number(p.category_id) === Number(c.id))
    if (prodsInCat.length > 0) { alert(`مش هينفع تمسح "${c.name}" ❌\nعشان فيه ${prodsInCat.length} منتج`); return }
    const ok = window.confirm(`متأكد تحذف تصنيف "${c.name}" ؟`); if (!ok) return
    try { await axios.delete(`${API}/categories/` + c.id, { headers: authHeaders }); loadProducts() } catch (e) { alert('مش قادر امسح'); console.log(e) }
  }
  const deleteProduct = async (p) => {
    if (!needAdmin()) return
    const ok = window.confirm(`متأكد تحذف منتج "${p.name}" ؟`); if (!ok) return
    try { await axios.delete(`${API}/products/` + p.id, { headers: authHeaders }); loadProducts() } catch (e) { alert('مش قادر امسح المنتج'); console.log(e) }
  }
  const saveCategoryEdit = async () => {
    if (!editCatName) return alert('اكتب اسم التصنيف')
    try { await axios.put(`${API}/categories/` + editingCatId, { name: editCatName, parent_id: editCatParentId || null }, { headers: authHeaders }); setEditingCatId(null); setEditCatName(''); setEditCatParentId(''); loadProducts(); alert('التصنيف اتعدل ✅') } catch (e) { alert('مش قادر اعدل'); console.log(e) }
  }
  const saveProductEdit = async () => {
    if (!editProd.name || !editProd.price) return alert('اكمل الاسم والسعر')
    try { await axios.put(`${API}/products/` + editingProdId, editProd, { headers: authHeaders }); setEditingProdId(null); loadProducts(); alert('المنتج اتعدل ✅') } catch (e) { alert('مش قادر اعدل'); console.log(e) }
  }
  const addVariant = async (productId) => {
    if (!needAdmin()) return
    if (!newVariant.color || !newVariant.size || !newVariant.price) return alert('اكمل اللون والمقاس والسعر')
    try { await axios.post(`${API}/products/${productId}/variants`, newVariant, { headers: authHeaders }); setNewVariant({ color: 'أسود', size: 'M', price: '', stock: 10 }); loadProducts(); alert('Sub Product اتضاف ✅') } catch (e) { alert(e.response?.data?.message || 'مش قادر اضيف Sub Product'); console.log(e) }
  }
  const saveVariantEdit = async (productId) => {
    try { await axios.put(`${API}/products/${productId}/variants/${editingVariantId}`, editVariant, { headers: authHeaders }); setEditingVariantId(null); loadProducts(); alert('Sub Product اتعدل ✅') } catch (e) { alert('مش قادر اعدل'); console.log(e) }
  }
  const deleteVariant = async (productId, variant) => {
    if (!needAdmin()) return
    const ok = window.confirm(`متأكد تمسح Sub Product ده؟\n${variant.color} - ${variant.size} - ${variant.price} جنيه`); if (!ok) return
    try { await axios.delete(`${API}/products/${productId}/variants/${variant.id}`, { headers: authHeaders }); loadProducts() } catch (e) { alert('مش قادر امسح'); console.log(e) }
  }
  const fetchOrders = async () => {
    if (!needAdmin()) return
    try { const res = await axios.get(`${API}/orders`, { headers: authHeaders }); setOrders(res.data); setShowOrders(true); setShowAdmin(false); setShowInquiries(false) } catch (err) { console.log(err); alert('مش قادر اجيب الطلبات') }
  }
  const changeStatus = async (id, newStatus) => {
    try { await axios.patch(`${API}/orders/` + id + '/status', { status: newStatus }, { headers: authHeaders }); fetchOrders(); loadProducts() } catch (err) { console.log(err); alert('مش قادر اغير الحالة') }
  }
  const deleteOrder = async (id) => {
    if (!needAdmin()) return
    const ok = window.confirm(`متأكد تحذف الطلب #${id} ؟\nهيرجع المخزون تاني`); if (!ok) return
    try { await axios.delete(`${API}/orders/${id}`, { headers: authHeaders }); fetchOrders(); loadProducts(); alert('الطلب اتمسح ✅') } catch (e) { alert('مش قادر امسح'); console.log(e) }
  }
  const saveOrderEdit = async () => {
    if (!editOrder.name || !editOrder.phone || !editOrder.address) return alert('اكمل الاسم والتليفون والعنوان')
    try { await axios.put(`${API}/orders/${editingOrderId}`, editOrder, { headers: authHeaders }); setEditingOrderId(null); fetchOrders(); alert('الطلب اتعدل ✅') } catch (e) { alert('مش قادر اعدل'); console.log(e) }
  }
  // ===== 3 - دوال الاستفسارات =====
  const fetchInquiries = async () => {
    if (!needAdmin()) return
    try {
      const res = await axios.get(`${API}/inquiries`, { headers: authHeaders })
      setInquiries(res.data); setShowInquiries(true); setShowAdmin(false); setShowOrders(false)
    } catch { alert('مش قادر اجيب الاستفسارات') }
  }
  // ===== العميل يجيب رسايله ورد الادمن =====
  const fetchMyInquiries = async () => {
    if (!user) { setShowAuth(true); setAuthMode('login'); return }
    try {
      const res = await axios.get(`${API}/my-inquiries`, { headers: authHeaders })
      setMyInquiries(res.data); setShowMyInquiries(true)
    } catch { alert('لسه مبعتش رسايل') }
  }
  const replyInquiry = async (id) => {
    if (!replyText[id]) return alert('اكتب الرد الأول')
    try {
      await axios.put(`${API}/inquiries/${id}/reply`, { reply: replyText[id] }, { headers: authHeaders })
      alert('الرد اتبعت ✅'); fetchInquiries()
    } catch { alert('مش قادر ارد') }
  }
  const deleteInquiry = async (id) => {
    if (!window.confirm('متأكد تمسح الرسالة دي ؟')) return
    try { await axios.delete(`${API}/inquiries/${id}`, { headers: authHeaders }); fetchInquiries() } catch { alert('مش قادر امسح') }
  }
  // ===== 4 - دوال الفاتورة + Excel =====
  const exportOrdersExcel = () => {
    if (orders.length === 0) return alert('مفيش طلبات')
    let csv = 'رقم الطلب,الاسم,التليفون,العنوان,الاجمالي,الحالة\n'
    orders.forEach(o => { csv += `${o.id},${o.name},${o.phone},${o.address},${o.total},${o.status}\n` })
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = 'orders.csv'; a.click()
  }
  const exportStockExcel = () => {
    let csv = 'المنتج,اللون,المقاس,السعر,المخزون\n'
    products.forEach(p => { p.variants?.forEach(v => { csv += `${p.name},${v.color},${v.size},${v.price},${v.stock}\n` }) })
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = 'stock.csv'; a.click()
  }
  const confirmOrder = async () => {
    if (!name || !phone || !address) { alert('اكمل بياناتك الأول'); return }
    try { const res = await axios.post(`${API}/orders`, { name, phone, address, items: cart }, { headers: authHeaders }); alert('تم استلام طلبك يا ' + name + ' ✅\nرقم الطلب: ' + res.data.order.id); setCart([]); setShowCheckout(false); setName(''); setPhone(''); setAddress(''); loadProducts() } catch (err) { console.log(err); alert(err.response?.data?.message || 'حصل مشكلة') }
  }
  const removeFromCart = (index) => setCart(prev => prev.filter((_, i) => i !== index))
  const changeQty = (index, delta) => {
    setCart(prev => prev.map((item, i) => {
      if (i !== index) return item
      const newQty = (item.quantity || 1) + delta
      if (newQty < 1) return item
      if (newQty > item.stock) { alert('المخزون المتاح بس: ' + item.stock); return item }
      return { ...item, quantity: newQty }
    }))
  }
  const addToCart = (product, variant) => {
    if (!variant) return
    if (variant.stock <= 0) { alert('المنتج ده خلص ❌'); return }
    const existIndex = cart.findIndex(item => item.id === variant.id)
    if (existIndex !== -1) { changeQty(existIndex, 1); return }
    setCart(prev => [...prev, { ...variant, product_name: product.name, product_id: product.id, quantity: 1 }])
  }
  const filtered = products.filter(p => {
    if (!selectedCat) return !search || p.name.toLowerCase().includes(search.toLowerCase())
    const childrenIds = categories.filter(c => Number(c.parent_id) === Number(selectedCat)).map(c => Number(c.id))
    const allIds = [Number(selectedCat), ...childrenIds]
    return allIds.includes(Number(p.category_id || p.category?.id)) && (!search || p.name.toLowerCase().includes(search.toLowerCase()))
  })
  const parents = categories.filter(c => !c.parent_id)
  const getChildren = (id) => categories.filter(c => Number(c.parent_id) === Number(id))
  const totalPrice = cart.reduce((s, it) => s + Number(it.price) * (it.quantity || 1), 0)
  const totalCount = cart.reduce((s, it) => s + (it.quantity || 1), 0)
  const C = { bg: '#05060A', panel: '#0F111A', card: '#151826', gold: '#FFD700', red: '#C8102E', cyan: '#00D4FF', text: '#E5E7EB', muted: '#9CA3AF', border: '#2A2E3F' }

  return (
    <div style={{ padding: '20px', direction: 'rtl', fontFamily: 'sans-serif', background: `radial-gradient(800px 400px at 50% -100px, rgba(0,212,255,0.15), transparent), radial-gradient(600px 300px at 90% 10%, rgba(255,215,0,0.1), transparent), ${C.bg}`, minHeight: '100vh', color: C.text }}>
      {showSplash && (
        <div className={`splash ${splashLeaving ? 'splash-hide' : ''}`}>
          <div className="splash-ring">
            <div className="arc" style={{ width: '62px', height: '62px', borderRadius: '50%', background: 'radial-gradient(circle, #fff, #00D4FF 40%, #0A3A4A)', border: '3px solid #00D4FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px' }}>⚡</div>
          </div>
          <div className="splash-logo" style={{ textAlign: 'center' }}>
            <h1 className="hud-title" style={{ color: '#FFD700', margin: 0, fontSize: '42px', letterSpacing: '4px' }}>STARK <span style={{ color: '#00D4FF' }}>STORE</span></h1>
            <p style={{ color: '#00D4FF', margin: '6px 0 0', letterSpacing: '4px', fontSize: '12px' }}>J.A.R.V.I.S SYSTEM LOADING <span className="blink">●</span></p>
          </div>
          <div style={{ width: '220px', height: '6px', background: '#1F2937', borderRadius: '10px', overflow: 'hidden' }}>
            <div style={{ height: '100%', background: 'linear-gradient(90deg, #00D4FF, #FFD700)', animation: 'loadBar 3.4s ease forwards', borderRadius: '10px' }}></div>
          </div>
          <p style={{ color: '#9CA3AF', fontSize: '13px', margin: 0 }}>I AM 【entity-IRON MAN¦canonical_name=IRON MAN】 ❤</p>
        </div>
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', background: 'rgba(15,17,26,0.8)', border: `1px solid ${C.border}`, borderRadius: '20px', padding: '16px 20px', backdropFilter: 'blur(10px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div className="arc float" style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'radial-gradient(circle, #fff, #00D4FF 40%, #0A3A4A)', border: '3px solid #00D4FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>⚡</div>
          <div><h1 className="hud-title" style={{ color: C.gold, margin: 0, fontSize: '24px' }}>STARK <span style={{ color: C.cyan }}>STORE</span></h1><p style={{ margin: 0, fontSize: '12px', color: C.cyan, letterSpacing: '2px' }}>J.A.R.V.I.S SYSTEM ONLINE <span className="blink">●</span></p></div>
        </div>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 J.A.R.V.I.S.. دور على منتج..." style={{ padding: '12px 16px', borderRadius: '25px', width: '280px', background: '#0A0C14', border: `1px solid ${C.border}`, color: '#fff' }} />
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          {user ? (
            <>
              <span style={{ color: C.gold, fontWeight: 'bold' }}>أهلا {user.name} {isAdmin ? '👑 Admin' : ''}</span>
              {isAdmin && <button onClick={() => { setShowAdmin(!showAdmin); setShowOrders(false); setShowInquiries(false) }} className="btn" style={{ background: 'transparent', color: C.gold, border: `1px solid ${C.gold}`, padding: '10px 18px', borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer' }}>إدارة ⚙</button>}
              {isAdmin && <button onClick={fetchOrders} className="btn" style={{ background: 'transparent', color: C.cyan, border: `1px solid ${C.cyan}`, padding: '10px 18px', borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer' }}>الطلبات 📦</button>}
              {isAdmin && <button onClick={fetchInquiries} className="btn" style={{ background: 'transparent', color: '#FFD700', border: `1px solid #FFD700`, padding: '10px 18px', borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer' }}>الاستفسارات ✉</button>}
              {!isAdmin && <button onClick={fetchMyOrders} className="btn" style={{ background: 'transparent', color: C.cyan, border: `1px solid ${C.cyan}`, padding: '10px 18px', borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer' }}>طلباتي 📦</button>}
              {!isAdmin && <button onClick={fetchMyInquiries} className="btn" style={{ background: 'transparent', color: '#FFD700', border: `1px solid #FFD700`, padding: '10px 18px', borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer' }}>رسايلي ✉️</button>}
              {!isAdmin && <button onClick={() => setShowProfile(true)} className="btn" style={{ background: 'transparent', color: C.gold, border: `1px solid ${C.gold}`, padding: '10px 18px', borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer' }}>حسابي 👤</button>}
              <button onClick={logout} className="btn" style={{ background: '#374151', color: '#fff', border: `1px solid ${C.border}`, padding: '10px 18px', borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer' }}>خروج 🚪</button>
            </>
          ) : (
            <>
              <button onClick={() => { setAuthMode('login'); setShowAuth(true) }} className="btn" style={{ background: C.cyan, color: '#000', border: 'none', padding: '10px 18px', borderRadius: '20px', fontWeight: '900', cursor: 'pointer' }}>دخول 🔑</button>
              <button onClick={() => { setAuthMode('register'); setShowAuth(true) }} className="btn" style={{ background: 'transparent', color: C.gold, border: `1px solid ${C.gold}`, padding: '10px 18px', borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer' }}>تسجيل جديد 📝</button>
            </>
          )}
          <div className="gold-glow" style={{ background: `linear-gradient(135deg, ${C.red}, #7A0A1A)`, color: '#fff', padding: '10px 18px', borderRadius: '20px', fontWeight: 'bold', border: `1px solid ${C.gold}` }}>السلة 🛒 : {totalCount}</div>
        </div>
      </div>

      {showAuth && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999 }}>
          <div className="modal" style={{ background: C.panel, border: `1px solid ${C.cyan}`, borderRadius: '20px', padding: '25px', width: '380px', maxWidth: '90vw' }}>
            <h2 style={{ color: C.gold, marginTop: 0 }}>{authMode === 'login' ? 'دخول - STARK ID 🔑' : 'حساب جديد 📝'}</h2>
            {authMode === 'register' && <input value={authForm.name} onChange={e => setAuthForm({ ...authForm, name: e.target.value })} placeholder="اسمك" style={{ width: '100%', padding: '12px', marginBottom: '10px', borderRadius: '10px', boxSizing: 'border-box' }} />}
            <input value={authForm.email} onChange={e => setAuthForm({ ...authForm, email: e.target.value })} placeholder="الايميل - admin@stark.com" style={{ width: '100%', padding: '12px', marginBottom: '10px', borderRadius: '10px', boxSizing: 'border-box' }} />
            <input type="password" value={authForm.password} onChange={e => setAuthForm({ ...authForm, password: e.target.value })} placeholder="الباسورد - 123456" style={{ width: '100%', padding: '12px', marginBottom: '15px', borderRadius: '10px', boxSizing: 'border-box' }} />
            <button onClick={handleAuth} className="btn" style={{ background: C.gold, color: '#000', border: 'none', padding: '12px', width: '100%', borderRadius: '12px', fontWeight: '900', cursor: 'pointer' }}>{authMode === 'login' ? 'دخول ✅' : 'اعمل حساب ✅'}</button>
            <button onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')} style={{ background: 'none', border: 'none', color: C.cyan, cursor: 'pointer', marginTop: '10px', width: '100%' }}>{authMode === 'login' ? 'معندكش حساب؟ سجل جديد' : 'عندك حساب؟ ادخل'}</button>
            <button onClick={() => setShowAuth(false)} style={{ background: '#374151', color: '#fff', border: 'none', padding: '8px', width: '100%', borderRadius: '10px', marginTop: '10px', cursor: 'pointer' }}>اقفل ❌</button>
            <p style={{ fontSize: '12px', color: C.muted, textAlign: 'center' }}>جرب الادمن: admin@stark.com / 123456</p>
          </div>
        </div>
      )}

      {showMyOrders && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999 }}>
          <div className="modal" style={{ background: C.panel, border: `1px solid ${C.cyan}`, borderRadius: '20px', padding: '25px', width: '500px', maxWidth: '90vw', maxHeight: '80vh', overflowY: 'auto' }}>
            <h2 style={{ color: C.gold, marginTop: 0 }}>طلباتي 📦 ({myOrders.length})</h2>
            {myOrders.length === 0 && <p>لسه معملتش طلبات</p>}
            {myOrders.map(o => (
              <div key={o.id} style={{ background: C.card, padding: '12px', borderRadius: '12px', marginBottom: '10px' }}>
                <b style={{ color: C.cyan }}>طلب #{o.id} - {o.status}</b>
                <p style={{ color: '#fff', margin: '5px 0' }}>💰 {o.total} جنيه - 📍 {o.address}</p>
                <p style={{ color: C.muted, fontSize: '13px' }}>{o.items?.map((it,i)=><span key={i}>{it.product_name} x {it.quantity || 1} | </span>)}</p>
              </div>
            ))}
            <button onClick={()=>setShowMyOrders(false)} style={{ background: '#374151', color: '#fff', border: 'none', padding: '10px', width: '100%', borderRadius: '10px', cursor: 'pointer' }}>اقفل ❌</button>
          </div>
        </div>
      )}
      {showMyInquiries && !isAdmin && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999 }}>
          <div className="modal" style={{ background: C.panel, border: `1px solid ${C.gold}`, borderRadius: '20px', padding: '25px', width: '500px', maxWidth: '90vw', maxHeight: '80vh', overflowY: 'auto' }}>
            <h2 style={{ color: C.gold, marginTop: 0 }}>رسايلي ✉️ ({myInquiries.length})</h2>
            {myInquiries.length === 0 && <p>لسه مبعتش أي رسالة</p>}
            {myInquiries.map(q => (
              <div key={q.id} style={{ background: C.card, padding: '15px', borderRadius: '12px', marginBottom: '12px', border: `1px solid ${C.border}` }}>
                <b style={{ color: C.cyan }}>{q.type} - {q.created_at?.slice(0,10)}</b>
                <p style={{ color: '#fff', margin: '8px 0' }}>رسالتك: {q.message}</p>
                {q.reply ? (
                  <p style={{ color: C.gold, background: '#0A0C14', padding: '10px', borderRadius: '8px', margin: 0 }}>✅ رد الادمن: {q.reply}</p>
                ) : (
                  <p style={{ color: C.muted, fontSize: '13px', margin: 0 }}>⏳ لسه الادمن مردش - استنى شوية</p>
                )}
              </div>
            ))}
            <button onClick={() => setShowMyInquiries(false)} style={{ background: '#374151', color: '#fff', border: 'none', padding: '10px', width: '100%', borderRadius: '10px', cursor: 'pointer', marginTop: '10px' }}>اقفل ❌</button>
          </div>
        </div>
      )}
      {showProfile && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999 }}>
          <div className="modal" style={{ background: C.panel, border: `1px solid ${C.gold}`, borderRadius: '20px', padding: '25px', width: '380px', maxWidth: '90vw' }}>
            <h2 style={{ color: C.gold, marginTop: 0 }}>حسابي 👤</h2>
            <p style={{ color: C.muted, fontSize: '13px' }}>ID: {user?.id} - الدور: {user?.role}</p>
            <input value={profileForm.name} onChange={e=>setProfileForm({...profileForm, name:e.target.value})} placeholder="اسمك" style={{ width: '100%', padding: '12px', marginBottom: '10px', borderRadius: '10px', boxSizing: 'border-box' }} />
            <input value={profileForm.email} disabled style={{ width: '100%', padding: '12px', marginBottom: '15px', borderRadius: '10px', boxSizing: 'border-box', opacity: 0.6 }} />
            <button onClick={updateProfile} className="btn" style={{ background: C.gold, color: '#000', border: 'none', padding: '12px', width: '100%', borderRadius: '12px', fontWeight: '900', cursor: 'pointer' }}>حفظ التعديل ✅</button>
            <button onClick={()=>setShowProfile(false)} style={{ background: '#374151', color: '#fff', border: 'none', padding: '10px', width: '100%', borderRadius: '10px', marginTop: '10px', cursor: 'pointer' }}>اقفل ❌</button>
          </div>
        </div>
      )}

      {showAdmin && isAdmin && (
        <div className="modal" style={{ marginTop: '20px', background: C.panel, border: `1px solid ${C.cyan}`, borderRadius: '20px', padding: '20px', boxShadow: '0 0 30px rgba(0,212,255,0.15)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 className="hud-title" style={{ color: C.gold, margin: 0, fontSize: '18px' }}>STARK LAB - إدارة المتجر 🛠</h2>
            <button onClick={() => setShowAdmin(false)} style={{ background: '#1F2937', color: '#fff', border: `1px solid ${C.border}`, padding: '6px 12px', borderRadius: '8px', cursor: 'pointer' }}>اقفل ❌</button>
          </div>
          <h3 style={{ color: C.cyan }}>إدارة التصنيفات</h3>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <input value={newCat} onChange={e => setNewCat(e.target.value)} placeholder="اسم تصنيف جديد" style={{ padding: '10px', borderRadius: '10px', flex: 1 }} />
            <select value={parentId} onChange={e => setParentId(e.target.value)} style={{ padding: '10px', borderRadius: '10px' }}><option value="">تصنيف رئيسي</option>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
            <button className="btn" onClick={async () => { if (!newCat) return alert('اكتب اسم التصنيف'); try { await axios.post(`${API}/categories`, { name: newCat, parent_id: parentId || null }, { headers: authHeaders }); setNewCat(''); setParentId(''); loadProducts(); alert('اتضاف ✅') } catch (e) { alert('مش قادر اضيف') } }} style={{ background: `linear-gradient(135deg, ${C.gold}, #B8860B)`, color: '#000', border: 'none', padding: '10px 16px', borderRadius: '10px', cursor: 'pointer', fontWeight: '900' }}>أضف تصنيف</button>
          </div>
          <div style={{ marginTop: '15px' }}>
            {categories.map(c => (
              <div key={c.id} style={{ padding: '10px 12px', background: C.card, marginBottom: '6px', borderRadius: '10px', border: `1px solid ${C.border}` }}>
                {editingCatId === c.id ? (
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <input value={editCatName} onChange={e => setEditCatName(e.target.value)} style={{ padding: '8px', borderRadius: '8px', flex: 1 }} />
                    <select value={editCatParentId} onChange={e => setEditCatParentId(e.target.value)} style={{ padding: '8px', borderRadius: '8px' }}><option value="">تصنيف رئيسي</option>{categories.filter(x => x.id !== editingCatId).map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select>
                    <button onClick={saveCategoryEdit} style={{ background: '#16A34A', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>حفظ ✅</button>
                    <button onClick={() => setEditingCatId(null)} style={{ background: '#374151', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: '8px', cursor: 'pointer' }}>إلغاء</button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#fff' }}>{c.name} {c.parent_id ? <span style={{ color: C.cyan }}>( فرعي )</span> : <span style={{ color: C.gold }}>( رئيسي )</span>}</span><div style={{ display: 'flex', gap: '8px' }}><button onClick={() => { setEditingCatId(c.id); setEditCatName(c.name); setEditCatParentId(c.parent_id || '') }} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>✏</button><button onClick={() => deleteCategory(c)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>🗑</button></div></div>
                )}
              </div>
            ))}
          </div>
          <h3 style={{ color: C.cyan, marginTop: '25px' }}>إضافة منتج سريع + صورة 📸</h3>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <input value={newProd.name} onChange={e => setNewProd({ ...newProd, name: e.target.value })} placeholder="اسم المنتج" style={{ padding: '10px', borderRadius: '10px', flex: 1 }} />
            <input value={newProd.price} onChange={e => setNewProd({ ...newProd, price: e.target.value })} placeholder="السعر" style={{ padding: '10px', borderRadius: '10px', width: '90px' }} />
            <select value={newProd.category_id} onChange={e => setNewProd({ ...newProd, category_id: e.target.value })} style={{ padding: '10px', borderRadius: '10px' }}><option value="">اختر تصنيف</option>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
            <input value={newProd.color} onChange={e => setNewProd({ ...newProd, color: e.target.value })} placeholder="اللون" style={{ padding: '10px', borderRadius: '10px', width: '80px' }} />
            <input value={newProd.size} onChange={e => setNewProd({ ...newProd, size: e.target.value })} placeholder="المقاس" style={{ padding: '10px', borderRadius: '10px', width: '80px' }} />
            <input type="number" value={newProd.stock} onChange={e => setNewProd({ ...newProd, stock: e.target.value })} placeholder="المخزون" style={{ padding: '10px', borderRadius: '10px', width: '80px' }} />
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '10px' }}>
            <input value={newProd.description} onChange={e => setNewProd({ ...newProd, description: e.target.value })} placeholder="وصف المنتج..." style={{ padding: '10px', borderRadius: '10px', flex: 1 }} />
            <input value={newProd.old_price} onChange={e => setNewProd({ ...newProd, old_price: e.target.value })} placeholder="السعر القديم" style={{ padding: '10px', borderRadius: '10px', width: '170px' }} />
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '10px', alignItems: 'center' }}>
            <input type="file" accept="image/*" onChange={e => handleImage(e, false)} style={{ padding: '8px', borderRadius: '10px' }} />
            <input value={newProd.image} onChange={e => setNewProd({ ...newProd, image: e.target.value })} placeholder="أو حط لينك صورة" style={{ padding: '10px', borderRadius: '10px', flex: 1 }} />
            {newProd.image && <img src={newProd.image} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} />}
            <button className="btn" onClick={async () => { if (!newProd.name || !newProd.price || !newProd.category_id) return alert('اكمل اسم المنتج والسعر والتصنيف'); try { await axios.post(`${API}/products`, { ...newProd, variants: [{ color: newProd.color, size: newProd.size, price: newProd.price, stock: newProd.stock }] }, { headers: authHeaders }); setNewProd({ name: '', price: '', old_price: '', description: '', category_id: '', color: 'أسود', size: 'M', stock: 10, image: '' }); loadProducts(); alert('المنتج اتضاف ✅') } catch (e) { alert(e.response?.data?.message || 'مش قادر اضيف المنتج') } }} style={{ background: C.cyan, color: '#000', border: 'none', padding: '10px 16px', borderRadius: '10px', cursor: 'pointer', fontWeight: '900' }}>أضف منتج</button>
          </div>
          <h3 style={{ marginTop: '20px', color: '#fff' }}>إدارة المنتجات</h3>
          {products.map(p => (
            <div key={p.id} style={{ padding: '10px 12px', background: C.card, marginBottom: '6px', borderRadius: '10px', border: `1px solid ${C.border}` }}>
              {editingProdId === p.id ? (
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <input value={editProd.name} onChange={e => setEditProd({ ...editProd, name: e.target.value })} placeholder="اسم المنتج" style={{ padding: '8px', borderRadius: '8px', flex: 1 }} />
                  <input value={editProd.price} onChange={e => setEditProd({ ...editProd, price: e.target.value })} placeholder="السعر" style={{ padding: '8px', borderRadius: '8px', width: '90px' }} />
                  <input value={editProd.old_price} onChange={e => setEditProd({ ...editProd, old_price: e.target.value })} placeholder="السعر القديم" style={{ padding: '8px', borderRadius: '8px', width: '90px' }} />
                  <input value={editProd.description} onChange={e => setEditProd({ ...editProd, description: e.target.value })} placeholder="الوصف" style={{ padding: '8px', borderRadius: '8px', flex: 1 }} />
                  <select value={editProd.category_id} onChange={e => setEditProd({ ...editProd, category_id: e.target.value })} style={{ padding: '8px', borderRadius: '8px' }}>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
                  <input type="file" accept="image/*" onChange={e => handleImage(e, true)} style={{ padding: '6px', borderRadius: '8px' }} />
                  <input value={editProd.image} onChange={e => setEditProd({ ...editProd, image: e.target.value })} placeholder="لينك الصورة" style={{ padding: '8px', borderRadius: '8px', flex: 1 }} />
                  <button onClick={saveProductEdit} style={{ background: '#16A34A', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>حفظ ✅</button>
                  <button onClick={() => setEditingProdId(null)} style={{ background: '#374151', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: '8px', cursor: 'pointer' }}>إلغاء</button>
                </div>
              ) : (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff' }}>{p.image && <img src={p.image} style={{ width: '35px', height: '35px', objectFit: 'cover', borderRadius: '6px', border: `1px solid ${C.gold}` }} />}{p.name} - {p.category?.name} - ({p.variants?.length || 0} Sub) - {p.price} ج</span>
                  <div style={{ display: 'flex', gap: '8px' }}><button onClick={() => { setEditingProdId(p.id); setEditProd({ name: p.name, price: p.price, old_price: p.old_price || '', description: p.description || '', category_id: p.category_id, image: p.image || '' }) }} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>✏</button><button onClick={() => deleteProduct(p)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>🗑</button></div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {showOrders && isAdmin && (
        <div className="modal" style={{ marginTop: '20px', background: C.panel, border: `1px solid ${C.cyan}`, borderRadius: '20px', padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ color: C.gold, margin: 0 }}>كل الطلبات 📦 ({orders.length})</h2>
            <button onClick={() => setShowOrders(false)} style={{ background: '#1F2937', color: '#fff', border: `1px solid ${C.border}`, padding: '6px 12px', borderRadius: '8px', cursor: 'pointer' }}>اقفل ❌</button>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '15px', flexWrap: 'wrap' }}>
            <button onClick={exportOrdersExcel} className="btn" style={{ background: '#16A34A', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold' }}>تصدير الطلبات Excel 📊</button>
            <button onClick={exportStockExcel} className="btn" style={{ background: C.gold, color: '#000', border: 'none', padding: '10px 16px', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold' }}>تصدير المخزون Excel 📦</button>
          </div>
          {orders.length === 0 && <p style={{ color: C.muted }}>لسه مفيش طلبات</p>}
          {orders.map(o => (
            <div key={o.id} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '15px', marginTop: '15px' }}>
              {editingOrderId === o.id ? (
                <div>
                  <h3 style={{ color: C.gold, marginTop: 0 }}>تعديل طلب #{o.id} ✏</h3>
                  <input value={editOrder.name} onChange={e => setEditOrder({...editOrder, name: e.target.value})} placeholder="اسم الزبون" style={{ width: '100%', padding: '10px', marginBottom: '8px', borderRadius: '8px', boxSizing: 'border-box' }} />
                  <input value={editOrder.phone} onChange={e => setEditOrder({...editOrder, phone: e.target.value})} placeholder="التليفون" style={{ width: '100%', padding: '10px', marginBottom: '8px', borderRadius: '8px', boxSizing: 'border-box' }} />
                  <input value={editOrder.address} onChange={e => setEditOrder({...editOrder, address: e.target.value})} placeholder="العنوان" style={{ width: '100%', padding: '10px', marginBottom: '8px', borderRadius: '8px', boxSizing: 'border-box' }} />
                  <select value={editOrder.status} onChange={e => setEditOrder({...editOrder, status: e.target.value})} style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '8px' }}>
                    <option value="pending">pending - قيد الانتظار</option>
                    <option value="delivered">delivered - تم التوصيل</option>
                    <option value="cancelled">cancelled - ملغي</option>
                  </select>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={saveOrderEdit} style={{ background: '#16A34A', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>حفظ ✅</button>
                    <button onClick={() => setEditingOrderId(null)} style={{ background: '#374151', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: '8px', cursor: 'pointer' }}>إلغاء</button>
                  </div>
                </div>
              ) : (
                <>
                  <b style={{ color: C.cyan }}>طلب رقم #{o.id} - {o.status}</b>
                  <p style={{ margin: '5px 0', color: '#fff' }}>👤 {o.name} - 📞 {o.phone}</p>
                  <p style={{ margin: '5px 0', color: C.muted }}>📍 {o.address}</p>
                  <p style={{ margin: '5px 0', color: C.gold }}>💰 الإجمالي: {o.total} جنيه</p>
                  <p style={{ margin: '5px 0', fontSize: '13px', color: C.muted }}>{o.items?.map((it, i) => (<span key={i}>{it.product_name} ({it.color} - {it.size}) x {it.quantity || 1} - {it.price} جنيه | </span>))}</p>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
                    <button onClick={() => setSelectedOrder(o)} className="btn" style={{ background: C.cyan, color: '#000', border: 'none', padding: '6px 12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>تفاصيل 👁</button>
                    <button onClick={() => { setEditingOrderId(o.id); setEditOrder({ name: o.name, phone: o.phone, address: o.address, status: o.status }) }} className="btn" style={{ background: C.gold, color: '#000', border: 'none', padding: '6px 12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>تعديل ✏</button>
                    <button onClick={() => deleteOrder(o.id)} className="btn" style={{ background: C.red, color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>حذف 🗑</button>
                    <button onClick={() => { setInvoiceOrder(o); setShowInvoice(true) }} className="btn" style={{ background: '#fff', color: '#000', border: 'none', padding: '6px 12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>فاتورة مؤقتة 🧾</button>
                    {o.status !== 'delivered' && (<button onClick={() => changeStatus(o.id, 'delivered')} className="btn" style={{ background: '#16A34A', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>تم التوصيل ✅</button>)}
                    {o.status !== 'cancelled' && (<button onClick={() => changeStatus(o.id, 'cancelled')} className="btn" style={{ background: '#374151', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>إلغاء ❌</button>)}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {showInquiries && isAdmin && (
        <div className="modal" style={{ marginTop: '20px', background: C.panel, border: `1px solid ${C.gold}`, borderRadius: '20px', padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ color: C.gold, margin: 0 }}>الاستفسارات والشكاوي ✉ ({inquiries.length})</h2>
            <button onClick={() => setShowInquiries(false)} style={{ background: '#1F2937', color: '#fff', border: `1px solid ${C.border}`, padding: '6px 12px', borderRadius: '8px', cursor: 'pointer' }}>اقفل ❌</button>
          </div>
          {inquiries.length === 0 && <p style={{ color: C.muted }}>لسه مفيش رسايل</p>}
          {inquiries.map(q => (
            <div key={q.id} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '15px', marginTop: '15px' }}>
              <b style={{ color: C.cyan }}>{q.type} - {q.name} - 📞 {q.phone}</b>
              <p style={{ color: '#fff', margin: '8px 0' }}>{q.message}</p>
              {q.reply && <p style={{ color: C.gold, background: '#0A0C14', padding: '10px', borderRadius: '8px' }}>ردك: {q.reply}</p>}
              <div style={{ display: 'flex', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
                <input value={replyText[q.id] || ''} onChange={e => setReplyText({ ...replyText, [q.id]: e.target.value })} placeholder="اكتب الرد هنا..." style={{ flex: 1, padding: '10px', borderRadius: '8px', minWidth: '180px' }} />
                <button onClick={() => replyInquiry(q.id)} className="btn" style={{ background: C.gold, color: '#000', border: 'none', padding: '10px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '900' }}>رد ✅</button>
                <a href={`https://wa.me/20${String(q.phone || '').replace(/^0/, '')}?text=${encodeURIComponent('رد على رسالتك: ' + (replyText[q.id] || q.reply || ''))}`} target="_blank" rel="noreferrer" className="btn" style={{ background: '#25D366', color: '#fff', padding: '10px 14px', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold' }}>واتساب 💬</a>
                <button onClick={() => deleteInquiry(q.id)} className="btn" style={{ background: C.red, color: '#fff', border: 'none', padding: '10px 14px', borderRadius: '8px', cursor: 'pointer' }}>حذف 🗑</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedOrder && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999 }}>
          <div className="modal" style={{ background: C.panel, border: `1px solid ${C.gold}`, borderRadius: '20px', padding: '25px', width: '500px', maxWidth: '90vw', maxHeight: '80vh', overflowY: 'auto' }}>
            <h2 style={{ color: C.gold, marginTop: 0 }}>تفاصيل طلب #{selectedOrder.id} 👁</h2>
            <p style={{ color: '#fff' }}>👤 {selectedOrder.name}</p>
            <p style={{ color: '#fff' }}>📞 {selectedOrder.phone}</p>
            <p style={{ color: '#fff' }}>📍 {selectedOrder.address}</p>
            <p style={{ color: C.gold }}>💰 {selectedOrder.total} جنيه - الحالة: {selectedOrder.status}</p>
            <hr style={{ borderColor: C.border }} />
            {selectedOrder.items?.map((it, i) => (
              <div key={i} style={{ background: C.card, padding: '10px', borderRadius: '10px', marginBottom: '8px', color: '#fff', fontSize: '14px' }}>
                {it.product_name} - {it.color} - {it.size} × {it.quantity || 1} = {it.price * (it.quantity || 1)} جنيه
              </div>
            ))}
            <button onClick={() => setSelectedOrder(null)} style={{ background: '#374151', color: '#fff', border: 'none', padding: '10px', width: '100%', borderRadius: '10px', cursor: 'pointer', marginTop: '10px' }}>اقفل ❌</button>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px', marginTop: '20px' }}>
        <button onClick={() => setSelectedCat(null)} className="btn" style={{ background: selectedCat === null ? C.gold : 'transparent', color: selectedCat === null ? '#000' : C.gold, border: `1px solid ${C.gold}`, padding: '8px 16px', borderRadius: '20px', cursor: 'pointer', fontWeight: '900' }}>الكل</button>
        {parents.map(parent => (
          <div key={parent.id} style={{ display: 'flex', gap: '8px', alignItems: 'center', background: 'rgba(21,24,38,0.9)', border: `1px solid ${C.border}`, borderRadius: '20px', padding: '4px 8px' }}>
            <button onClick={() => setSelectedCat(parent.id)} style={{ background: selectedCat === parent.id ? C.cyan : 'transparent', color: selectedCat === parent.id ? '#000' : '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold', padding: '6px 12px', borderRadius: '15px' }}>{parent.name}</button>
            {getChildren(parent.id).map(child => (<button key={child.id} onClick={() => setSelectedCat(child.id)} style={{ background: selectedCat === child.id ? C.red : '#0F111A', color: '#fff', border: `1px solid ${C.border}`, padding: '6px 12px', borderRadius: '15px', cursor: 'pointer' }}>{child.name}</button>))}
          </div>
        ))}
      </div>

      {filtered.length === 0 && <p style={{ color: C.muted }}>جاري التحميل... أو مفيش منتجات في التصنيف ده</p>}
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {filtered.map(p => {
          const sel = selectedVariant[p.id] || p.variants?.[0]
          const isOpen = openVariantFor === p.id
          return (
            <div key={p.id} className="card" style={{ background: `linear-gradient(180deg, #1A1E2E, #0F111A)`, border: `1px solid ${C.border}`, padding: '18px', borderRadius: '20px', width: '300px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
              {p.image ? <img src={p.image} style={{ width: '100%', height: '190px', objectFit: 'cover', borderRadius: '14px', marginBottom: '12px', border: `1px solid ${C.border}` }} /> : <div style={{ width: '100%', height: '190px', background: '#0A0C14', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '50px', marginBottom: '12px', border: `1px dashed ${C.cyan}` }}>🦾</div>}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><h3 style={{ color: '#fff', margin: '0 0 6px 0', fontSize: '18px' }}>{p.name}</h3><span style={{ fontSize: '10px', background: C.cyan, color: '#000', padding: '3px 8px', borderRadius: '20px', fontWeight: '900' }}>STARK</span></div>
              <p style={{ color: C.muted, fontSize: '14px', minHeight: '20px' }}>{p.description}</p>
              <p style={{ fontSize: '12px', color: C.cyan }}>التصنيف: {p.category?.name} | Sub: {p.variants?.length || 0}</p>
              <p><b style={{ color: C.gold, fontSize: '22px' }}>{sel?.price || p.price} جنيه</b> <del style={{ color: '#666' }}>{p.old_price}</del></p>
              <p style={{ fontSize: '13px', fontWeight: 'bold', color: C.cyan }}>اختر اللون والمقاس:</p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {p.variants?.map(v => (<button key={v.id} onClick={() => setSelectedVariant(prev => ({ ...prev, [p.id]: v }))} disabled={v.stock <= 0} style={{ background: sel?.id === v.id ? C.gold : '#0F111A', color: sel?.id === v.id ? '#000' : '#fff', border: `1px solid ${sel?.id === v.id ? C.gold : C.border}`, padding: '6px 10px', borderRadius: '8px', cursor: v.stock <= 0 ? 'not-allowed' : 'pointer', fontSize: '13px', opacity: v.stock <= 0 ? 0.4 : 1, fontWeight: 'bold' }}>{v.color} - {v.size} ({v.stock}) {v.stock <= 0 ? 'خلص ❌' : ''}</button>))}
              </div>
              {sel && <p style={{ background: 'rgba(0,212,255,0.1)', border: `1px solid ${C.cyan}`, padding: '8px', borderRadius: '8px', fontSize: '13px', marginTop: '10px', color: C.cyan }}>المختار: {sel.color} - {sel.size} | المتوفر: {sel.stock}</p>}
              <button onClick={() => addToCart(p, sel)} disabled={!sel || sel.stock <= 0} className="btn" style={{ background: sel?.stock <= 0 ? '#374151' : `linear-gradient(135deg, ${C.red}, #7A0A1A)`, color: 'white', border: `1px solid ${C.gold}`, padding: '12px', width: '100%', borderRadius: '12px', marginTop: '10px', cursor: 'pointer', fontWeight: '900' }}>{sel?.stock <= 0 ? 'خلص من المخزون ❌' : 'أضف للسلة 🛒 - DEPLOY'}</button>
              {isAdmin && <button onClick={() => setOpenVariantFor(isOpen ? null : p.id)} className="btn" style={{ background: 'transparent', color: C.cyan, border: `1px solid ${C.cyan}`, padding: '8px', width: '100%', borderRadius: '10px', marginTop: '8px', cursor: 'pointer', fontWeight: 'bold' }}>{isOpen ? 'اقفل إدارة Sub Products ❌' : 'إدارة Sub Products ⚙'}</button>}
              {isOpen && isAdmin && (
                <div style={{ marginTop: '12px', background: '#0A0C14', padding: '12px', borderRadius: '12px', border: `1px solid ${C.border}` }}>
                  <b style={{ color: C.gold, fontSize: '14px' }}>كل الـ Sub Products:</b>
                  {p.variants?.map(v => (
                    editingVariantId === v.id ? (
                      <div key={v.id} style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', background: C.card, padding: '8px', borderRadius: '8px', marginTop: '6px' }}>
                        <input value={editVariant.color} onChange={e => setEditVariant({ ...editVariant, color: e.target.value })} placeholder="اللون" style={{ width: '60px', padding: '6px', borderRadius: '6px' }} />
                        <input value={editVariant.size} onChange={e => setEditVariant({ ...editVariant, size: e.target.value })} placeholder="المقاس" style={{ width: '50px', padding: '6px', borderRadius: '6px' }} />
                        <input value={editVariant.price} onChange={e => setEditVariant({ ...editVariant, price: e.target.value })} placeholder="السعر" style={{ width: '70px', padding: '6px', borderRadius: '6px' }} />
                        <input type="number" value={editVariant.stock} onChange={e => setEditVariant({ ...editVariant, stock: e.target.value })} placeholder="المخزون" style={{ width: '60px', padding: '6px', borderRadius: '6px' }} />
                        <button onClick={() => saveVariantEdit(p.id)} style={{ background: '#16A34A', color: '#fff', border: 'none', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>حفظ ✅</button>
                        <button onClick={() => setEditingVariantId(null)} style={{ padding: '6px 10px', borderRadius: '6px', cursor: 'pointer', background: '#374151', color: '#fff', border: 'none' }}>إلغاء</button>
                      </div>
                    ) : (
                      <div key={v.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: C.card, padding: '6px 10px', borderRadius: '8px', marginTop: '6px', fontSize: '13px', color: '#fff' }}>
                        <span>{v.color} - {v.size} - {v.price} ج - مخزون {v.stock}</span>
                        <div style={{ display: 'flex', gap: '6px' }}><button onClick={() => { setEditingVariantId(v.id); setEditVariant({ color: v.color, size: v.size, price: v.price, stock: v.stock }) }} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>✏</button><button onClick={() => deleteVariant(p.id, v)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>🗑</button></div>
                      </div>
                    )
                  ))}
                  <p style={{ fontSize: '13px', fontWeight: 'bold', marginTop: '12px', color: C.cyan }}>+ أضف Sub Product جديد:</p>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    <input value={newVariant.color} onChange={e => setNewVariant({ ...newVariant, color: e.target.value })} placeholder="اللون" style={{ padding: '8px', borderRadius: '8px', width: '70px' }} />
                    <input value={newVariant.size} onChange={e => setNewVariant({ ...newVariant, size: e.target.value })} placeholder="المقاس" style={{ padding: '8px', borderRadius: '8px', width: '70px' }} />
                    <input value={newVariant.price} onChange={e => setNewVariant({ ...newVariant, price: e.target.value })} placeholder="السعر" style={{ padding: '8px', borderRadius: '8px', width: '70px' }} />
                    <input type="number" value={newVariant.stock} onChange={e => setNewVariant({ ...newVariant, stock: e.target.value })} placeholder="المخزون" style={{ padding: '8px', borderRadius: '8px', width: '70px' }} />
                    <button onClick={() => addVariant(p.id)} className="btn" style={{ background: C.gold, color: '#000', border: 'none', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer', fontWeight: '900' }}>أضف ✅</button>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {cart.length > 0 && (
        <div className="modal" style={{ marginTop: '30px', background: C.panel, border: `1px solid ${C.gold}`, borderRadius: '20px', padding: '20px', boxShadow: '0 0 30px rgba(255,215,0,0.1)' }}>
          <h2 style={{ color: C.gold }} className="hud-title">سلة التسوق 🛒 - STARK CARGO</h2>
          {cart.map((item, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px', background: C.card, padding: '10px', borderRadius: '10px' }}>
              <p style={{ color: '#fff', margin: 0 }}>{item.product_name} - {item.color} - {item.size} - {item.price} جنيه</p>
              <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                <button onClick={() => changeQty(i, -1)} style={{ padding: '4px 10px', borderRadius: '6px', cursor: 'pointer', background: '#0A0C14', color: '#fff', border: `1px solid ${C.border}` }}>-</button><b style={{ color: C.gold }}>{item.quantity || 1}</b><button onClick={() => changeQty(i, 1)} style={{ padding: '4px 10px', borderRadius: '6px', cursor: 'pointer', background: '#0A0C14', color: '#fff', border: `1px solid ${C.border}` }}>+</button><button onClick={() => removeFromCart(i)} style={{ background: 'transparent', color: '#FF6B6B', border: '1px solid #FF6B6B', padding: '4px 10px', borderRadius: '8px', cursor: 'pointer' }}>حذف ❌</button>
              </div>
            </div>
          ))}
          <b style={{ color: C.gold }}>الإجمالي: {totalPrice} جنيه</b><br /><br />
          <button onClick={() => setShowCheckout(true)} className="btn" style={{ background: `linear-gradient(135deg, ${C.gold}, #B8860B)`, color: '#000', border: 'none', padding: '12px 20px', borderRadius: '12px', cursor: 'pointer', fontWeight: '900', width: '100%' }}>اطلب دلوقتي ✅ - INITIATE PROTOCOL</button>
          {showCheckout && (
            <div style={{ marginTop: '20px', background: '#0A0C14', padding: '15px', borderRadius: '12px', border: `1px solid ${C.cyan}` }}>
              <h3 style={{ color: C.cyan, marginTop: 0 }}>بيانات الطلب - J.A.R.V.I.S VERIFICATION</h3>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="اسمك" style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '8px', boxSizing: 'border-box' }} />
              <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="رقم التليفون" style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '8px', boxSizing: 'border-box' }} />
              <input value={address} onChange={e => setAddress(e.target.value)} placeholder="العنوان" style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '8px', boxSizing: 'border-box' }} />
              <button onClick={confirmOrder} className="btn" style={{ background: C.cyan, color: '#000', border: 'none', padding: '12px', width: '100%', borderRadius: '10px', cursor: 'pointer', fontWeight: '900' }}>تأكيد الطلب - {totalPrice} جنيه</button>
            </div>
          )}
        </div>
      )}

      <div style={{ marginTop: '40px', background: 'linear-gradient(135deg, #0F111A, #151826)', border: `1px solid ${C.gold}`, borderRadius: '20px', padding: '25px', textAlign: 'center' }}>
        <h2 style={{ color: C.gold, margin: '0 0 6px 0' }}>تواصل معانا 📱</h2>
        <p style={{ color: C.muted, margin: '0 0 18px 0' }}>{SOCIAL.address} • {SOCIAL.hours}</p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href={`https://wa.me/${SOCIAL.whatsapp}`} target="_blank" rel="noreferrer" className="btn" style={{ background: '#25D366', color: '#fff', padding: '12px 20px', borderRadius: '25px', textDecoration: 'none', fontWeight: '900' }}>واتساب 💬</a>
          <a href={SOCIAL.facebook} target="_blank" rel="noreferrer" className="btn" style={{ background: '#1877F2', color: '#fff', padding: '12px 20px', borderRadius: '25px', textDecoration: 'none', fontWeight: '900' }}>فيسبوك 📘</a>
          <a href={SOCIAL.instagram} target="_blank" rel="noreferrer" className="btn" style={{ background: 'linear-gradient(45deg, #F58529, #DD2A7B, #8134AF)', color: '#fff', padding: '12px 20px', borderRadius: '25px', textDecoration: 'none', fontWeight: '900' }}>انستجرام 📸</a>
          <a href={SOCIAL.linkedin} target="_blank" rel="noreferrer" className="btn" style={{ background: '#0A66C2', color: '#fff', padding: '12px 20px', borderRadius: '25px', textDecoration: 'none', fontWeight: '900' }}>لينكدإن 💼</a>
          <a href={`tel:${SOCIAL.phone}`} className="btn" style={{ background: C.gold, color: '#000', padding: '12px 20px', borderRadius: '25px', textDecoration: 'none', fontWeight: '900' }}>اتصل بينا 📞 {SOCIAL.phone}</a>
        </div>
        <button onClick={() => setShowContact(true)} className="btn" style={{ background: 'transparent', color: C.cyan, border: `1px solid ${C.cyan}`, padding: '12px 25px', borderRadius: '25px', cursor: 'pointer', fontWeight: '900', marginTop: '18px' }}>ابعت استفسار / شكوى ✉</button>
      </div>

      <a href={`https://wa.me/${SOCIAL.whatsapp}`} target="_blank" rel="noreferrer" className="float" style={{ position: 'fixed', bottom: '20px', left: '20px', zIndex: 998, width: '60px', height: '60px', borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', textDecoration: 'none', boxShadow: '0 10px 25px rgba(37,211,102,0.5)' }}>💬</a>

      {showContact && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999 }}>
          <div className="modal" style={{ background: C.panel, border: `1px solid ${C.gold}`, borderRadius: '20px', padding: '25px', width: '400px', maxWidth: '90vw' }}>
            <h2 style={{ color: C.gold, marginTop: 0 }}>ابعت رسالتك ✉</h2>
            <select value={contactForm.type} onChange={e => setContactForm({ ...contactForm, type: e.target.value })} style={{ width: '100%', padding: '12px', marginBottom: '10px', borderRadius: '10px' }}>
              <option value="استفسار">استفسار</option>
              <option value="شكوى">شكوى</option>
              <option value="اقتراح">اقتراح</option>
              <option value="طلب جملة">طلب جملة</option>
            </select>
            <input value={contactForm.name} onChange={e => setContactForm({ ...contactForm, name: e.target.value })} placeholder="اسمك" style={{ width: '100%', padding: '12px', marginBottom: '10px', borderRadius: '10px', boxSizing: 'border-box' }} />
            <input value={contactForm.phone} onChange={e => setContactForm({ ...contactForm, phone: e.target.value })} placeholder="رقم التليفون" style={{ width: '100%', padding: '12px', marginBottom: '10px', borderRadius: '10px', boxSizing: 'border-box' }} />
            <textarea value={contactForm.message} onChange={e => setContactForm({ ...contactForm, message: e.target.value })} placeholder="اكتب رسالتك هنا..." rows={4} style={{ width: '100%', padding: '12px', marginBottom: '15px', borderRadius: '10px', boxSizing: 'border-box' }} />
            <button onClick={sendInquiry} className="btn" style={{ background: C.gold, color: '#000', border: 'none', padding: '12px', width: '100%', borderRadius: '12px', fontWeight: '900', cursor: 'pointer' }}>ابعت ✅</button>
            <button onClick={() => setShowContact(false)} style={{ background: '#374151', color: '#fff', border: 'none', padding: '10px', width: '100%', borderRadius: '10px', marginTop: '10px', cursor: 'pointer' }}>اقفل ❌</button>
          </div>
        </div>
      )}

      {showInvoice && invoiceOrder && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999 }}>
          <div className="modal" style={{ background: '#fff', color: '#000', borderRadius: '15px', padding: '25px', width: '450px', maxWidth: '90vw', maxHeight: '85vh', overflowY: 'auto', direction: 'rtl' }}>
            <h2 style={{ textAlign: 'center', margin: 0 }}>ELALFY STORE - فاتورة مؤقتة</h2>
            <p style={{ textAlign: 'center', fontSize: '13px', color: '#666' }}>المحلة الكبرى - الغربية | 01129425546 | يوميا 8 ص - 8 م</p>
            <hr />
            <p><b>رقم الطلب:</b> #{invoiceOrder.id} | <b>الحالة:</b> {invoiceOrder.status}</p>
            <p><b>الزبون:</b> {invoiceOrder.name}</p>
            <p><b>التليفون:</b> {invoiceOrder.phone}</p>
            <p><b>العنوان:</b> {invoiceOrder.address}</p>
            <hr />
            {invoiceOrder.items?.map((it, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                <span>{it.product_name} ({it.color} - {it.size}) × {it.quantity || 1}</span>
                <b>{it.price * (it.quantity || 1)} ج</b>
              </div>
            ))}
            <hr />
            <h3 style={{ display: 'flex', justifyContent: 'space-between' }}><span>الإجمالي:</span><span>{invoiceOrder.total} جنيه</span></h3>
            <p style={{ fontSize: '12px', color: '#666', textAlign: 'center' }}>فاتورة مؤقتة لحين التسجيل في Arab-Sys - غير ضريبية</p>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => window.print()} style={{ background: '#000', color: '#fff', border: 'none', padding: '10px', flex: 1, borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>طباعة 🖨</button>
              <button onClick={() => setShowInvoice(false)} style={{ background: '#e5e7eb', border: 'none', padding: '10px', flex: 1, borderRadius: '8px', cursor: 'pointer' }}>اقفل ❌</button>
            </div>
          </div>
        </div>
      )}

      <p style={{ textAlign: 'center', color: C.muted, fontSize: '12px', marginTop: '30px', letterSpacing: '2px' }}>POWERED BY STARK INDUSTRIES • I AM IRON MAN ❤</p>
    </div>
  )
}
export default App
