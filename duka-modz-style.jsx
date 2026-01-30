import React, { useState, useEffect } from 'react';
import { ShoppingCart, User, LogOut, Menu, X, Search, Star, Shield, Clock, CheckCircle, Package, Phone, Mail, Instagram, Facebook, Twitter, MessageCircle, CreditCard, Zap, Award, Users, TrendingUp, ChevronRight, Filter, SortAsc, Eye, Plus, Edit2, Trash2, Settings } from 'lucide-react';

// ============================================================================
// CONFIGURAÇÃO E DADOS INICIAIS
// ============================================================================

const PLATFORMS = ['Todos', 'PC', 'PlayStation 4', 'PlayStation 5', 'Xbox One', 'Xbox Series'];

const INITIAL_PRODUCTS = [
  // PC
  {
    id: 1,
    name: 'Conta Iniciante PC',
    platform: 'PC',
    price: 35.00,
    originalPrice: 50.00,
    level: '50-100',
    money: 'R$ 10 milhões',
    features: ['Nível 50-100', 'R$ 10 milhões', 'Veículos básicos', 'Entrega imediata'],
    image: '💻',
    badge: 'Mais Vendido',
    delivery: '1-3 horas',
    active: true
  },
  {
    id: 2,
    name: 'Conta Premium PC',
    platform: 'PC',
    price: 75.00,
    originalPrice: 95.00,
    level: '200+',
    money: 'R$ 50 milhões',
    features: ['Nível 200+', 'R$ 50 milhões', 'Todos os negócios', 'Veículos premium', 'Roupas exclusivas'],
    image: '👑',
    badge: 'Premium',
    delivery: '1-3 horas',
    active: true
  },
  {
    id: 3,
    name: 'Conta Ultimate PC',
    platform: 'PC',
    price: 95.00,
    originalPrice: 120.00,
    level: '300+',
    money: 'R$ 100 milhões',
    features: ['Nível 300+', 'R$ 100 milhões', 'Tudo desbloqueado', 'Garagem completa', 'Veículos moddeds'],
    image: '🏆',
    badge: 'Recomendado',
    delivery: '1-3 horas',
    active: true
  },
  // PlayStation 4
  {
    id: 4,
    name: 'Conta Básica PS4',
    platform: 'PlayStation 4',
    price: 45.00,
    originalPrice: 60.00,
    level: '50-100',
    money: 'R$ 15 milhões',
    features: ['Nível 50-100', 'R$ 15 milhões', 'Veículos básicos', 'Entrega rápida'],
    image: '🎮',
    delivery: '2-4 horas',
    active: true
  },
  {
    id: 5,
    name: 'Conta Premium PS4',
    platform: 'PlayStation 4',
    price: 65.00,
    originalPrice: 85.00,
    level: '150+',
    money: 'R$ 40 milhões',
    features: ['Nível 150+', 'R$ 40 milhões', 'Negócios ativos', 'Garagem premium'],
    image: '⭐',
    badge: 'Popular',
    delivery: '2-4 horas',
    active: true
  },
  // PlayStation 5
  {
    id: 6,
    name: 'Conta Iniciante PS5',
    platform: 'PlayStation 5',
    price: 50.00,
    originalPrice: 65.00,
    level: '50-100',
    money: 'R$ 20 milhões',
    features: ['Nível 50-100', 'R$ 20 milhões', 'Nova geração', 'Entrega rápida'],
    image: '🎯',
    delivery: '2-4 horas',
    active: true
  },
  {
    id: 7,
    name: 'Conta Premium PS5',
    platform: 'PlayStation 5',
    price: 75.00,
    originalPrice: 95.00,
    level: '200+',
    money: 'R$ 60 milhões',
    features: ['Nível 200+', 'R$ 60 milhões', 'Tudo desbloqueado', 'Nova geração'],
    image: '🔥',
    badge: 'Mais Vendido',
    delivery: '2-4 horas',
    active: true
  },
  // Xbox
  {
    id: 8,
    name: 'Conta Básica Xbox One',
    platform: 'Xbox One',
    price: 45.00,
    originalPrice: 60.00,
    level: '50-100',
    money: 'R$ 15 milhões',
    features: ['Nível 50-100', 'R$ 15 milhões', 'Veículos básicos'],
    image: '🎮',
    delivery: '2-4 horas',
    active: true
  },
  {
    id: 9,
    name: 'Conta Premium Xbox Series',
    platform: 'Xbox Series',
    price: 75.00,
    originalPrice: 95.00,
    level: '200+',
    money: 'R$ 50 milhões',
    features: ['Nível 200+', 'R$ 50 milhões', 'Nova geração', 'Tudo desbloqueado'],
    image: '⚡',
    badge: 'Novo',
    delivery: '2-4 horas',
    active: true
  },
  // Serviços de UP
  {
    id: 10,
    name: 'UP de Nível (1-120)',
    platform: 'Todos',
    price: 60.00,
    originalPrice: 80.00,
    level: '1-120',
    money: '-',
    features: ['Evolua até nível 120', 'Método seguro', 'Não precisa senha', 'Todas plataformas'],
    image: '⬆️',
    delivery: '24-48 horas',
    active: true
  },
  {
    id: 11,
    name: 'UP de Dinheiro R$ 30M',
    platform: 'Todos',
    price: 55.00,
    originalPrice: 70.00,
    level: '-',
    money: 'R$ 30 milhões',
    features: ['R$ 30 milhões', 'Processo discreto', 'Método seguro', 'Todas plataformas'],
    image: '💰',
    delivery: '12-24 horas',
    active: true
  },
  {
    id: 12,
    name: 'UP Completo (Nível + Dinheiro)',
    platform: 'Todos',
    price: 95.00,
    originalPrice: 120.00,
    level: '1-150',
    money: 'R$ 50 milhões',
    features: ['Nível até 150', 'R$ 50 milhões', 'Desbloqueios', 'Todas plataformas'],
    image: '🚀',
    badge: 'Melhor Custo-Benefício',
    delivery: '24-48 horas',
    active: true
  }
];

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================

export default function DukaModzStyle() {
  const [currentPage, setCurrentPage] = useState('home');
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [platformFilter, setPlatformFilter] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sortBy, setSortBy] = useState('featured');

  // LocalStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('gtaUser');
    const savedOrders = localStorage.getItem('gtaOrders');
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem('gtaUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('gtaUser');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('gtaOrders', JSON.stringify(orders));
  }, [orders]);

  // Funções de autenticação
  const login = (email, password) => {
    if (email === 'admin@dukamodz.com' && password === 'admin123') {
      setUser({ email, name: 'Administrador', isAdmin: true });
      setCurrentPage('admin');
      return true;
    }
    setUser({ email, name: email.split('@')[0], isAdmin: false });
    return true;
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    setCurrentPage('home');
  };

  // Funções de carrinho
  const addToCart = (product) => {
    if (!user) {
      setCurrentPage('login');
      return;
    }
    setCart([...cart, { ...product, cartId: Date.now() }]);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const checkout = (paymentMethod) => {
    const newOrder = {
      id: Date.now(),
      items: cart,
      total: cart.reduce((sum, item) => sum + item.price, 0),
      status: 'Pendente',
      date: new Date().toISOString(),
      paymentMethod,
      userId: user.email
    };
    setOrders([...orders, newOrder]);
    setCart([]);
    setCurrentPage('account');
  };

  // Filtrar e ordenar produtos
  let filteredProducts = products.filter(product => {
    const matchesPlatform = platformFilter === 'Todos' || product.platform === platformFilter;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesPlatform && matchesSearch && product.active;
  });

  if (sortBy === 'price-low') {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  }

  // ============================================================================
  // PÁGINAS
  // ============================================================================

  const renderHome = () => (
    <div className="space-y-12">
      {/* Hero moderno e clean */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 px-8 py-20 md:px-16">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-3xl">
          <h1 className="mb-4 text-5xl font-black leading-tight text-white md:text-6xl">
            Contas e Ups<br/>GTA 5 Online
          </h1>
          <p className="mb-8 text-xl text-white/90">
            Trabalhamos com todas as plataformas • Nova e antiga geração<br/>
            Entrega rápida e suporte 24h
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => setCurrentPage('shop')}
              className="rounded-xl bg-white px-8 py-4 font-bold text-purple-600 shadow-xl transition-all hover:scale-105"
            >
              Ver Produtos
            </button>
            <button 
              onClick={() => setCurrentPage('contact')}
              className="rounded-xl border-2 border-white bg-white/10 px-8 py-4 font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20"
            >
              Fale Conosco
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid gap-6 md:grid-cols-4">
        {[
          { icon: Users, value: '10.000+', label: 'Clientes Satisfeitos' },
          { icon: Award, value: '4.9/5', label: 'Avaliação Média' },
          { icon: Zap, value: '2h', label: 'Entrega Média' },
          { icon: Shield, value: '100%', label: 'Seguro' }
        ].map((stat, i) => (
          <div key={i} className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm">
            <stat.icon className="mx-auto mb-3 h-8 w-8 text-purple-600" />
            <div className="mb-1 text-3xl font-black text-gray-900">{stat.value}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Produtos em destaque */}
      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-3xl font-black text-gray-900">🔥 Produtos em Destaque</h2>
          <button 
            onClick={() => setCurrentPage('shop')}
            className="flex items-center gap-2 font-bold text-purple-600 transition-colors hover:text-purple-700"
          >
            Ver todos <ChevronRight className="h-5 w-5" />
          </button>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {products.filter(p => p.badge).slice(0, 3).map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onBuy={() => addToCart(product)}
              onView={() => { setSelectedProduct(product); setCurrentPage('product'); }}
            />
          ))}
        </div>
      </section>

      {/* Escolha sua plataforma */}
      <section>
        <h2 className="mb-6 text-center text-3xl font-black text-gray-900">Escolha Sua Plataforma</h2>
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
          {PLATFORMS.filter(p => p !== 'Todos').map((platform, i) => (
            <button
              key={i}
              onClick={() => { setPlatformFilter(platform); setCurrentPage('shop'); }}
              className="rounded-xl border-2 border-gray-200 bg-white p-6 text-center font-bold text-gray-900 transition-all hover:border-purple-600 hover:shadow-lg"
            >
              <div className="mb-2 text-3xl">
                {platform.includes('PC') && '💻'}
                {platform.includes('PlayStation 4') && '🎮'}
                {platform.includes('PlayStation 5') && '🎯'}
                {platform.includes('Xbox One') && '🎮'}
                {platform.includes('Xbox Series') && '⚡'}
              </div>
              <div className="text-sm">{platform}</div>
            </button>
          ))}
        </div>
      </section>

      {/* Depoimentos */}
      <section className="rounded-3xl bg-gray-50 p-8 md:p-12">
        <h2 className="mb-8 text-center text-3xl font-black text-gray-900">O Que Nossos Clientes Dizem</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { name: 'Lucas S.', text: 'Melhor serviço! Recebi em 2 horas e tudo certinho.', rating: 5 },
            { name: 'Marina P.', text: 'Comprei uma conta PS5 e estou muito satisfeita. Recomendo!', rating: 5 },
            { name: 'Rafael M.', text: 'Suporte excelente e entrega super rápida. Já é a terceira vez que compro.', rating: 5 }
          ].map((testimonial, i) => (
            <div key={i} className="rounded-2xl border border-gray-200 bg-white p-6">
              <div className="mb-3 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="mb-3 text-gray-700">"{testimonial.text}"</p>
              <p className="font-bold text-gray-900">— {testimonial.name}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  const renderShop = () => (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div>
        <h1 className="mb-2 text-4xl font-black text-gray-900">Todos os Produtos</h1>
        <p className="text-gray-600">Encontre a conta ou serviço ideal para você</p>
      </div>

      {/* Filtros */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-12 pr-4 text-gray-900 focus:border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-600/20"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 focus:border-purple-600 focus:outline-none"
          >
            <option value="featured">Destaque</option>
            <option value="price-low">Menor Preço</option>
            <option value="price-high">Maior Preço</option>
          </select>
        </div>

        <div className="flex flex-wrap gap-2">
          {PLATFORMS.map(platform => (
            <button
              key={platform}
              onClick={() => setPlatformFilter(platform)}
              className={`rounded-lg px-4 py-2 font-bold transition-all ${
                platformFilter === platform
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'border border-gray-200 bg-white text-gray-700 hover:border-purple-600'
              }`}
            >
              {platform}
            </button>
          ))}
        </div>
      </div>

      {/* Produtos */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onBuy={() => addToCart(product)}
            onView={() => { setSelectedProduct(product); setCurrentPage('product'); }}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center">
          <div className="mb-4 text-6xl">🔍</div>
          <p className="text-xl text-gray-600">Nenhum produto encontrado</p>
        </div>
      )}
    </div>
  );

  const renderProduct = () => {
    if (!selectedProduct) return null;

    return (
      <div className="mx-auto max-w-6xl">
        <button
          onClick={() => setCurrentPage('shop')}
          className="mb-6 flex items-center gap-2 font-bold text-purple-600 transition-colors hover:text-purple-700"
        >
          ← Voltar para loja
        </button>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Imagem */}
          <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-purple-50 to-pink-50 p-12">
            <div className="text-center text-9xl">{selectedProduct.image}</div>
          </div>

          {/* Detalhes */}
          <div className="space-y-6">
            {selectedProduct.badge && (
              <div className="inline-block rounded-full bg-purple-100 px-4 py-1 text-sm font-bold text-purple-700">
                {selectedProduct.badge}
              </div>
            )}

            <div>
              <h1 className="mb-2 text-4xl font-black text-gray-900">{selectedProduct.name}</h1>
              <p className="text-lg text-gray-600">{selectedProduct.platform}</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-4xl font-black text-gray-900">R$ {selectedProduct.price.toFixed(2)}</div>
              {selectedProduct.originalPrice && (
                <div className="text-xl text-gray-400 line-through">R$ {selectedProduct.originalPrice.toFixed(2)}</div>
              )}
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-700">
                <Package className="h-5 w-5 text-purple-600" />
                <span><strong>Nível:</strong> {selectedProduct.level}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <CreditCard className="h-5 w-5 text-purple-600" />
                <span><strong>Dinheiro:</strong> {selectedProduct.money}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <Clock className="h-5 w-5 text-purple-600" />
                <span><strong>Entrega:</strong> {selectedProduct.delivery}</span>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
              <h3 className="mb-3 font-bold text-gray-900">O que está incluso:</h3>
              <ul className="space-y-2">
                {selectedProduct.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-700">
                    <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => addToCart(selectedProduct)}
              className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 py-4 font-bold text-white shadow-lg transition-all hover:scale-105"
            >
              Adicionar ao Carrinho
            </button>

            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
              <p className="text-sm text-blue-900">
                <Shield className="mb-1 inline h-4 w-4" /> <strong>Compra Segura:</strong> Todos os nossos produtos são testados e seguros. Suporte 24h disponível.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderCart = () => (
    <div className="mx-auto max-w-4xl space-y-6">
      <h1 className="text-4xl font-black text-gray-900">Meu Carrinho</h1>

      {cart.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center">
          <div className="mb-4 text-6xl">🛒</div>
          <p className="mb-4 text-xl text-gray-600">Seu carrinho está vazio</p>
          <button
            onClick={() => setCurrentPage('shop')}
            className="rounded-xl bg-purple-600 px-6 py-3 font-bold text-white transition-all hover:bg-purple-700"
          >
            Ir para a loja
          </button>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map(item => (
              <div key={item.cartId} className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-6">
                <div className="text-4xl">{item.image}</div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900">{item.name}</h3>
                  <p className="text-sm text-gray-600">{item.platform}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-gray-900">R$ {item.price.toFixed(2)}</div>
                </div>
                <button
                  onClick={() => removeFromCart(item.cartId)}
                  className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-600 transition-colors hover:bg-red-100"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <div className="mb-4 flex items-center justify-between text-3xl font-black text-gray-900">
              <span>Total:</span>
              <span>R$ {cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}</span>
            </div>
            <button
              onClick={() => setCurrentPage('checkout')}
              className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 py-4 font-bold text-white shadow-lg transition-all hover:scale-105"
            >
              Finalizar Compra
            </button>
          </div>
        </>
      )}
    </div>
  );

  const renderCheckout = () => {
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <h1 className="text-4xl font-black text-gray-900">Finalizar Compra</h1>

        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold text-gray-900">Resumo do Pedido</h2>
          <div className="space-y-2">
            {cart.map(item => (
              <div key={item.cartId} className="flex justify-between text-gray-700">
                <span>{item.name}</span>
                <span className="font-bold">R$ {item.price.toFixed(2)}</span>
              </div>
            ))}
            <div className="border-t border-gray-200 pt-2">
              <div className="flex justify-between text-2xl font-black text-gray-900">
                <span>Total</span>
                <span>R$ {total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold text-gray-900">Método de Pagamento</h2>
          <div className="space-y-3">
            <button
              onClick={() => {
                checkout('PIX');
                alert('✅ Pedido realizado! Você receberá as instruções por email.');
              }}
              className="w-full rounded-xl border-2 border-green-500 bg-green-50 p-4 text-left font-bold text-green-700 transition-all hover:bg-green-100"
            >
              <div className="flex items-center gap-3">
                <div className="text-3xl">📱</div>
                <div>
                  <div>PIX</div>
                  <div className="text-sm font-normal text-gray-600">Aprovação instantânea</div>
                </div>
              </div>
            </button>
            <button
              onClick={() => {
                checkout('Cartão de Crédito');
                alert('✅ Pedido realizado! Redirecionando para pagamento...');
              }}
              className="w-full rounded-xl border-2 border-purple-500 bg-purple-50 p-4 text-left font-bold text-purple-700 transition-all hover:bg-purple-100"
            >
              <div className="flex items-center gap-3">
                <CreditCard className="h-8 w-8" />
                <div>
                  <div>Cartão de Crédito</div>
                  <div className="text-sm font-normal text-gray-600">Em até 12x sem juros</div>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderContact = () => (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="text-center">
        <h1 className="mb-2 text-4xl font-black text-gray-900">Entre em Contato</h1>
        <p className="text-xl text-gray-600">Estamos aqui para ajudar 24 horas por dia</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <a
          href="https://wa.me/5521996564533"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-2xl border border-gray-200 bg-white p-8 text-center transition-all hover:border-green-500 hover:shadow-lg"
        >
          <MessageCircle className="mx-auto mb-4 h-12 w-12 text-green-600" />
          <h3 className="mb-2 font-bold text-gray-900">WhatsApp</h3>
          <p className="text-sm text-gray-600">+55 21 99656-4533</p>
        </a>

        <a
          href="mailto:dukamodz@gmail.com"
          className="rounded-2xl border border-gray-200 bg-white p-8 text-center transition-all hover:border-purple-500 hover:shadow-lg"
        >
          <Mail className="mx-auto mb-4 h-12 w-12 text-purple-600" />
          <h3 className="mb-2 font-bold text-gray-900">Email</h3>
          <p className="text-sm text-gray-600">dukamodz@gmail.com</p>
        </a>

        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
          <Clock className="mx-auto mb-4 h-12 w-12 text-blue-600" />
          <h3 className="mb-2 font-bold text-gray-900">Atendimento</h3>
          <p className="text-sm text-gray-600">24 horas por dia</p>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-8">
        <h2 className="mb-6 text-2xl font-black text-gray-900">Redes Sociais</h2>
        <div className="flex justify-center gap-6">
          <a href="#" className="rounded-full border border-gray-200 p-4 transition-all hover:border-blue-600 hover:bg-blue-50">
            <Facebook className="h-6 w-6 text-blue-600" />
          </a>
          <a href="#" className="rounded-full border border-gray-200 p-4 transition-all hover:border-pink-600 hover:bg-pink-50">
            <Instagram className="h-6 w-6 text-pink-600" />
          </a>
          <a href="#" className="rounded-full border border-gray-200 p-4 transition-all hover:border-blue-400 hover:bg-blue-50">
            <Twitter className="h-6 w-6 text-blue-400" />
          </a>
        </div>
      </div>
    </div>
  );

  const renderLogin = () => {
    const [isRegister, setIsRegister] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      if (login(email, password)) {
        setCurrentPage('shop');
      }
    };

    return (
      <div className="mx-auto max-w-md">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <h1 className="mb-6 text-center text-3xl font-black text-gray-900">
            {isRegister ? 'Criar Conta' : 'Entrar'}
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div>
                <label className="mb-2 block font-bold text-gray-700">Nome</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-gray-900 focus:border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-600/20"
                  required
                />
              </div>
            )}
            <div>
              <label className="mb-2 block font-bold text-gray-700">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-gray-900 focus:border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-600/20"
                required
              />
            </div>
            <div>
              <label className="mb-2 block font-bold text-gray-700">Senha</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-gray-900 focus:border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-600/20"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 py-3 font-bold text-white shadow-lg transition-all hover:scale-105"
            >
              {isRegister ? 'Criar Conta' : 'Entrar'}
            </button>
          </form>

          <div className="mt-4 text-center">
            <button
              onClick={() => setIsRegister(!isRegister)}
              className="font-bold text-purple-600 transition-colors hover:text-purple-700"
            >
              {isRegister ? 'Já tem conta? Faça login' : 'Não tem conta? Cadastre-se'}
            </button>
          </div>

          <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-4">
            <p className="text-center text-sm text-blue-900">
              <strong>Admin:</strong> admin@dukamodz.com / admin123
            </p>
          </div>
        </div>
      </div>
    );
  };

  const renderAccount = () => {
    const userOrders = orders.filter(order => order.userId === user.email);

    return (
      <div className="space-y-6">
        <h1 className="text-4xl font-black text-gray-900">Minha Conta</h1>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <h2 className="mb-4 text-xl font-bold text-gray-900">Informações</h2>
            <div className="space-y-2 text-gray-700">
              <div><strong>Nome:</strong> {user.name}</div>
              <div><strong>Email:</strong> {user.email}</div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <h2 className="mb-4 text-xl font-bold text-gray-900">Estatísticas</h2>
            <div className="space-y-2 text-gray-700">
              <div><strong>Pedidos:</strong> {userOrders.length}</div>
              <div><strong>Total Gasto:</strong> R$ {userOrders.reduce((sum, o) => sum + o.total, 0).toFixed(2)}</div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold text-gray-900">Histórico de Pedidos</h2>
          {userOrders.length === 0 ? (
            <p className="text-gray-600">Você ainda não fez nenhum pedido.</p>
          ) : (
            <div className="space-y-4">
              {userOrders.map(order => (
                <div key={order.id} className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-gray-900">Pedido #{order.id}</div>
                      <div className="text-sm text-gray-600">{new Date(order.date).toLocaleString('pt-BR')}</div>
                    </div>
                    <div className={`rounded-full px-3 py-1 text-sm font-bold ${
                      order.status === 'Concluído' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {order.status}
                    </div>
                  </div>
                  <div className="space-y-1 text-sm text-gray-700">
                    {order.items.map((item, i) => (
                      <div key={i}>• {item.name}</div>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-gray-200 pt-3">
                    <div className="text-sm text-gray-600">{order.paymentMethod}</div>
                    <div className="font-bold text-gray-900">R$ {order.total.toFixed(2)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderAdmin = () => {
    const [editingProduct, setEditingProduct] = useState(null);
    const [showProductForm, setShowProductForm] = useState(false);

    const saveProduct = (productData) => {
      if (productData.id && products.find(p => p.id === productData.id)) {
        setProducts(products.map(p => p.id === productData.id ? productData : p));
      } else {
        setProducts([...products, { ...productData, id: Date.now() }]);
      }
      setShowProductForm(false);
      setEditingProduct(null);
    };

    const deleteProduct = (id) => {
      if (confirm('Excluir este produto?')) {
        setProducts(products.filter(p => p.id !== id));
      }
    };

    const updateOrderStatus = (orderId, newStatus) => {
      setOrders(orders.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      ));
    };

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-black text-gray-900">Painel Admin</h1>
          <button
            onClick={() => { setShowProductForm(true); setEditingProduct(null); }}
            className="flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2 font-bold text-white transition-all hover:bg-green-700"
          >
            <Plus className="h-5 w-5" />
            Novo Produto
          </button>
        </div>

        {/* Stats */}
        <div className="grid gap-6 md:grid-cols-4">
          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <div className="mb-2 text-3xl">📦</div>
            <div className="text-2xl font-bold text-gray-900">{products.length}</div>
            <div className="text-gray-600">Produtos</div>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <div className="mb-2 text-3xl">🛍️</div>
            <div className="text-2xl font-bold text-gray-900">{orders.length}</div>
            <div className="text-gray-600">Pedidos</div>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <div className="mb-2 text-3xl">💰</div>
            <div className="text-2xl font-bold text-gray-900">R$ {orders.reduce((s, o) => s + o.total, 0).toFixed(2)}</div>
            <div className="text-gray-600">Faturamento</div>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <div className="mb-2 text-3xl">⏳</div>
            <div className="text-2xl font-bold text-gray-900">{orders.filter(o => o.status === 'Pendente').length}</div>
            <div className="text-gray-600">Pendentes</div>
          </div>
        </div>

        {/* Produtos */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold text-gray-900">Produtos</h2>
          <div className="space-y-3">
            {products.map(product => (
              <div key={product.id} className="flex items-center gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
                <div className="text-3xl">{product.image}</div>
                <div className="flex-1">
                  <div className="font-bold text-gray-900">{product.name}</div>
                  <div className="text-sm text-gray-600">{product.platform}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900">R$ {product.price.toFixed(2)}</div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setEditingProduct(product)}
                    className="rounded-lg border border-blue-200 bg-blue-50 p-2 text-blue-600 transition-colors hover:bg-blue-100"
                  >
                    <Edit2 className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => deleteProduct(product.id)}
                    className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-600 transition-colors hover:bg-red-100"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pedidos */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold text-gray-900">Pedidos</h2>
          <div className="space-y-3">
            {orders.map(order => (
              <div key={order.id} className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-gray-900">Pedido #{order.id}</div>
                    <div className="text-sm text-gray-600">{order.userId}</div>
                  </div>
                  <div className="font-bold text-gray-900">R$ {order.total.toFixed(2)}</div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => updateOrderStatus(order.id, 'Pendente')}
                    className={`flex-1 rounded-lg px-3 py-2 text-sm font-bold ${
                      order.status === 'Pendente'
                        ? 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    Pendente
                  </button>
                  <button
                    onClick={() => updateOrderStatus(order.id, 'Concluído')}
                    className={`flex-1 rounded-lg px-3 py-2 text-sm font-bold ${
                      order.status === 'Concluído'
                        ? 'bg-green-100 text-green-700 border border-green-200'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    Concluído
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // HEADER
  // ============================================================================

  const Header = () => (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <button
            onClick={() => setCurrentPage('home')}
            className="text-2xl font-black text-gray-900 transition-all hover:scale-105"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
              DUKA MODZ
            </span>
          </button>

          <nav className="hidden items-center gap-6 md:flex">
            <button onClick={() => setCurrentPage('home')} className="font-bold text-gray-700 transition-colors hover:text-purple-600">
              Início
            </button>
            <button onClick={() => setCurrentPage('shop')} className="font-bold text-gray-700 transition-colors hover:text-purple-600">
              Produtos
            </button>
            <button onClick={() => setCurrentPage('contact')} className="font-bold text-gray-700 transition-colors hover:text-purple-600">
              Contato
            </button>
            {user && !user.isAdmin && (
              <button onClick={() => setCurrentPage('account')} className="font-bold text-gray-700 transition-colors hover:text-purple-600">
                Minha Conta
              </button>
            )}
            {user?.isAdmin && (
              <button onClick={() => setCurrentPage('admin')} className="font-bold text-gray-700 transition-colors hover:text-purple-600">
                Admin
              </button>
            )}
          </nav>

          <div className="flex items-center gap-3">
            {user && !user.isAdmin && (
              <button
                onClick={() => setCurrentPage('cart')}
                className="relative rounded-xl border border-gray-200 bg-white p-2 text-purple-600 transition-all hover:bg-gray-50"
              >
                <ShoppingCart className="h-6 w-6" />
                {cart.length > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-pink-600 text-xs font-bold text-white">
                    {cart.length}
                  </span>
                )}
              </button>
            )}
            {user ? (
              <button
                onClick={logout}
                className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 font-bold text-gray-700 transition-all hover:bg-gray-50"
              >
                <LogOut className="h-5 w-5" />
                <span className="hidden md:inline">Sair</span>
              </button>
            ) : (
              <button
                onClick={() => setCurrentPage('login')}
                className="rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-2 font-bold text-white shadow-lg transition-all hover:scale-105"
              >
                Entrar
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );

  // ============================================================================
  // COMPONENTES
  // ============================================================================

  const ProductCard = ({ product, onBuy, onView }) => (
    <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-xl">
      {product.badge && (
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 text-center text-sm font-bold text-white">
          {product.badge}
        </div>
      )}
      <div className="flex h-40 items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="text-7xl transition-transform group-hover:scale-110">{product.image}</div>
      </div>
      <div className="p-6">
        <div className="mb-2 text-sm font-bold text-purple-600">{product.platform}</div>
        <h3 className="mb-2 text-xl font-black text-gray-900">{product.name}</h3>
        <div className="mb-4 flex items-center gap-2 text-sm text-gray-600">
          <Clock className="h-4 w-4" />
          <span>{product.delivery}</span>
        </div>
        <div className="mb-4 flex items-baseline gap-2">
          <div className="text-3xl font-black text-gray-900">R$ {product.price.toFixed(2)}</div>
          {product.originalPrice && (
            <div className="text-lg text-gray-400 line-through">R$ {product.originalPrice.toFixed(2)}</div>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={onView}
            className="flex-1 rounded-xl border border-purple-600 bg-white py-3 font-bold text-purple-600 transition-all hover:bg-purple-50"
          >
            Ver Detalhes
          </button>
          <button
            onClick={onBuy}
            className="flex-1 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 py-3 font-bold text-white transition-all hover:scale-105"
          >
            Comprar
          </button>
        </div>
      </div>
    </div>
  );

  const WhatsAppButton = () => (
    <a
      href="https://wa.me/5521996564533"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-2xl transition-all hover:scale-110"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );

  // ============================================================================
  // RENDER
  // ============================================================================

  return (
    <div className="min-h-screen bg-gray-50">
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
      `}</style>

      <Header />

      <main className="container mx-auto px-4 py-8">
        {currentPage === 'home' && renderHome()}
        {currentPage === 'shop' && renderShop()}
        {currentPage === 'product' && renderProduct()}
        {currentPage === 'cart' && renderCart()}
        {currentPage === 'checkout' && renderCheckout()}
        {currentPage === 'contact' && renderContact()}
        {currentPage === 'login' && renderLogin()}
        {currentPage === 'account' && user && !user.isAdmin && renderAccount()}
        {currentPage === 'admin' && user?.isAdmin && renderAdmin()}
      </main>

      <WhatsAppButton />

      <footer className="border-t border-gray-200 bg-white py-8">
        <div className="container mx-auto px-4">
          <div className="mb-6 grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="mb-3 text-xl font-black text-gray-900">DUKA MODZ</h3>
              <p className="text-gray-600">Contas e serviços de upgrade para GTA 5 Online. Todas as plataformas.</p>
            </div>
            <div>
              <h3 className="mb-3 font-bold text-gray-900">Contato</h3>
              <div className="space-y-2 text-gray-600">
                <div>📱 +55 21 99656-4533</div>
                <div>📧 dukamodz@gmail.com</div>
                <div>🕐 Atendimento 24h</div>
              </div>
            </div>
            <div>
              <h3 className="mb-3 font-bold text-gray-900">Redes Sociais</h3>
              <div className="flex gap-4">
                <a href="#" className="text-gray-600 transition-colors hover:text-purple-600">
                  <Facebook className="h-6 w-6" />
                </a>
                <a href="#" className="text-gray-600 transition-colors hover:text-purple-600">
                  <Instagram className="h-6 w-6" />
                </a>
                <a href="#" className="text-gray-600 transition-colors hover:text-purple-600">
                  <Twitter className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-6 text-center text-gray-600">
            <p>© 2026 Duka Modz - Todos os direitos reservados</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
