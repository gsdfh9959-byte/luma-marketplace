'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function AddProduct() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: 'Видеокарты',
    type: 'sale' as 'sale' | 'rent',
    image_url: ''
  })

  const gpuBrands = [
    'NVIDIA RTX 4090',
    'NVIDIA RTX 4080',
    'NVIDIA RTX 4070 Ti',
    'NVIDIA RTX 4070',
    'NVIDIA RTX 4060 Ti',
    'NVIDIA RTX 4060',
    'NVIDIA RTX 3090',
    'NVIDIA RTX 3080',
    'NVIDIA RTX 3070',
    'NVIDIA RTX 3060',
    'AMD RX 7900 XTX',
    'AMD RX 7900 XT',
    'AMD RX 7800 XT',
    'AMD RX 7700 XT',
    'AMD RX 6950 XT',
    'AMD RX 6900 XT',
    'AMD RX 6800 XT',
    'AMD RX 6700 XT',
    'Другая модель'
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { error } = await supabase
        .from('products')
        .insert([{
          title: formData.title,
          description: formData.description || null,
          price: parseFloat(formData.price),
          category: 'Видеокарты',
          type: formData.type,
          image_url: formData.image_url || null
        }])

      if (error) throw error

      router.push('/')
    } catch (error) {
      console.error('Ошибка добавления:', error)
      alert('Ошибка при добавлении видеокарты 😢')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* ШАПКА */}
      <header className="bg-white/80 backdrop-blur-lg shadow-lg border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4">
            <a 
              href="/"
              className="text-4xl hover:scale-110 transition-transform cursor-pointer text-black"
            >
              ←
            </a>
            <div>
              <h1 className="text-4xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                Добавить видеокарту
              </h1>
              <p className="text-gray-600 mt-1">🎮 Продай или сдай в аренду свою GPU</p>
            </div>
          </div>
        </div>
      </header>

      {/* ФОРМА */}
      <main className="max-w-3xl mx-auto px-4 py-12">
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-2xl p-8 space-y-6">
          
          {/* МОДЕЛЬ ВИДЕОКАРТЫ */}
          <div>
            <label className="block text-sm font-bold text-black mb-2">
              🎮 Модель видеокарты *
            </label>
            <select
              required
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all text-black font-medium bg-white"
            >
              <option value="" className="text-gray-400">Выбери модель</option>
              {gpuBrands.map((gpu) => (
                <option key={gpu} value={gpu} className="text-black">{gpu}</option>
              ))}
            </select>
            
            {formData.title === 'Другая модель' && (
              <input
                type="text"
                required
                placeholder="Введи модель вручную (например: NVIDIA GTX 1080 Ti)"
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all mt-3 text-black font-medium bg-white placeholder-gray-400"
              />
            )}
          </div>

          {/* ОПИСАНИЕ */}
          <div>
            <label className="block text-sm font-bold text-black mb-2">
              📄 Описание
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              placeholder="Состояние, производитель (MSI, ASUS и т.д.), объем памяти, особенности..."
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all resize-none text-black font-medium bg-white placeholder-gray-400"
            />
            <p className="text-xs text-gray-600 mt-2 font-medium">
              💡 Совет: Укажи производителя, объем памяти, состояние, причину продажи
            </p>
          </div>

          {/* ТИП */}
          <div>
            <label className="block text-sm font-bold text-black mb-3">
              🎯 Что хочешь сделать? *
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setFormData({...formData, type: 'sale'})}
                className={`p-6 rounded-xl border-2 font-bold transition-all ${
                  formData.type === 'sale'
                    ? 'border-purple-500 bg-purple-50 text-purple-700 scale-105'
                    : 'border-gray-300 hover:border-purple-300 text-black'
                }`}
              >
                <div className="text-4xl mb-2">💰</div>
                <div className="text-lg">Продать</div>
                <div className="text-xs text-gray-600 mt-1 font-medium">Продажа навсегда</div>
              </button>
              <button
                type="button"
                onClick={() => setFormData({...formData, type: 'rent'})}
                className={`p-6 rounded-xl border-2 font-bold transition-all ${
                  formData.type === 'rent'
                    ? 'border-purple-500 bg-purple-50 text-purple-700 scale-105'
                    : 'border-gray-300 hover:border-purple-300 text-black'
                }`}
              >
                <div className="text-4xl mb-2">🏠</div>
                <div className="text-lg">Сдать в аренду</div>
                <div className="text-xs text-gray-600 mt-1 font-medium">Временно</div>
              </button>
            </div>
          </div>

          {/* ЦЕНА */}
          <div>
            <label className="block text-sm font-bold text-black mb-2">
              💰 Цена (₽) {formData.type === 'rent' ? 'в месяц' : ''} *
            </label>
            <input
              type="number"
              required
              min="0"
              step="100"
              value={formData.price}
              onChange={(e) => setFormData({...formData, price: e.target.value})}
              placeholder={formData.type === 'rent' ? '15000 ₽/месяц' : '75000 ₽'}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all text-black font-bold text-lg bg-white placeholder-gray-400"
            />
            {formData.type === 'rent' && (
              <p className="text-xs text-gray-600 mt-2 font-medium">
                💡 Укажи стоимость аренды за 1 месяц
              </p>
            )}
          </div>

          {/* ССЫЛКА НА ИЗОБРАЖЕНИЕ */}
          <div>
            <label className="block text-sm font-bold text-black mb-2">
              🖼️ Фото видеокарты
            </label>
            <input
              type="url"
              value={formData.image_url}
              onChange={(e) => setFormData({...formData, image_url: e.target.value})}
              placeholder="https://example.com/gpu-photo.jpg"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all text-black font-medium bg-white placeholder-gray-400"
            />
            <p className="text-xs text-gray-600 mt-2 font-medium">
              💡 Вставь ссылку на изображение (можно с Google Images, Imgur и т.д.)
            </p>
            
            {formData.image_url && (
              <div className="mt-4 rounded-xl overflow-hidden border-2 border-gray-300">
                <img 
                  src={formData.image_url} 
                  alt="Предпросмотр" 
                  className="w-full h-64 object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
              </div>
            )}
          </div>

          {/* КНОПКИ */}
          <div className="flex gap-4 pt-4">
            <a
              href="/"
              className="flex-1 px-6 py-4 border-2 border-gray-300 text-black font-bold rounded-xl hover:bg-gray-50 transition-all text-center"
            >
              Отмена
            </a>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? '⏳ Публикация...' : '🚀 Опубликовать'}
            </button>
          </div>
        </form>
      </main>
    </div>
  )
}