'use client'

import { useEffect, useState } from 'react'
import { supabase, type Product } from '@/lib/supabase'

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'sale' | 'rent'>('all')

  useEffect(() => {
    async function loadProducts() {
      let query = supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })

      if (filter !== 'all') {
        query = query.eq('type', filter)
      }

      const { data, error } = await query

      if (error) {
        console.error('Ошибка загрузки:', error)
      } else {
        setProducts(data || [])
      }
      setLoading(false)
    }

    loadProducts()
  }, [filter])

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* ШАПКА */}
      <header className="bg-white/80 backdrop-blur-lg shadow-lg border-b border-purple-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-5xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                🎮 GPU Marketplace
              </h1>
              <p className="text-gray-600 mt-2 text-lg font-medium">
                Продажа и аренда видеокарт
              </p>
            </div>
            
            <div className="hidden md:flex gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">{products.length}</div>
                <div className="text-xs text-gray-500">видеокарт</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-pink-600">24/7</div>
                <div className="text-xs text-gray-500">онлайн</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* ПАНЕЛЬ С ФИЛЬТРАМИ */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Все видеокарты
            </h2>
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  filter === 'all'
                    ? 'bg-purple-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Все
              </button>
              <button
                onClick={() => setFilter('sale')}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  filter === 'sale'
                    ? 'bg-purple-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                💰 Продажа
              </button>
              <button
                onClick={() => setFilter('rent')}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  filter === 'rent'
                    ? 'bg-purple-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                🏠 Аренда
              </button>
            </div>
          </div>
          
          <a 
            href="/add-product"
            className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              <span className="text-2xl">+</span>
              Добавить видеокарту
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>
        </div>

        {/* ЗАГРУЗКА */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative">
              <div className="w-20 h-20 border-8 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 w-20 h-20 border-8 border-transparent border-t-pink-600 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1s' }}></div>
            </div>
            <p className="mt-6 text-xl font-semibold text-gray-700 animate-pulse">
              Загружаем видеокарты...
            </p>
          </div>
        )}
        
        {/* НЕТ ТОВАРОВ */}
        {!loading && products.length === 0 && (
          <div className="relative overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl shadow-xl p-16 text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
            
            <div className="relative z-10">
              <div className="text-8xl mb-6 animate-bounce">🎮</div>
              <h3 className="text-3xl font-bold text-gray-800 mb-3">
                Пока нет видеокарт
              </h3>
              <p className="text-xl text-gray-600 mb-8">
                Будь первым, кто добавит свою GPU!
              </p>
              <a 
                href="/add-product"
                className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                Добавить первую видеокарту 🚀
              </a>
            </div>
          </div>
        )}
        
        {/* СПИСОК ВИДЕОКАРТ */}
        {!loading && products.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div 
                key={product.id}
                className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden"
                style={{ 
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                {/* Изображение */}
                <div className="relative h-56 bg-gradient-to-br from-purple-200 via-pink-200 to-blue-200 overflow-hidden">
                  {product.image_url ? (
                    <img 
                      src={product.image_url} 
                      alt={product.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <span className="text-7xl animate-bounce">🎮</span>
                    </div>
                  )}
                  
                  {/* Бейдж типа */}
                  <div className="absolute top-4 right-4">
                    <span className="px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-bold shadow-lg">
                      {product.type === 'sale' && '💰 Продажа'}
                      {product.type === 'rent' && '🏠 Аренда'}
                    </span>
                  </div>
                </div>

                {/* Контент */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                    {product.title}
                  </h3>

                  {product.description && (
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {product.description}
                    </p>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div>
                      <div className="text-3xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        {product.price.toLocaleString()} ₽
                      </div>
                      {product.type === 'rent' && (
                        <div className="text-xs text-gray-500 mt-1">
                          в месяц
                        </div>
                      )}
                    </div>

                    <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                      {product.type === 'sale' ? 'Купить' : 'Арендовать'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* ФУТЕР */}
      <footer className="mt-20 bg-white/80 backdrop-blur-lg border-t border-purple-100 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-600">
            Made with 💜 by LUMA Team • 2024
          </p>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  )
}