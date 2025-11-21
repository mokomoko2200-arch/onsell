const fs = require('fs');
const path = require('path');

// Firebase設定（あなたの設定を埋め込んでいます）
const firebaseConfigCode = `import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBLnUoxfjSSQay9DjsIXsu5YYl_HCxHhK8",
  authDomain: "onsell-124a8.firebaseapp.com",
  projectId: "onsell-124a8",
  storageBucket: "onsell-124a8.firebasestorage.app",
  messagingSenderId: "462119959088",
  appId: "1:462119959088:web:e3e5ab02074172f87d0bf5",
  measurementId: "G-LZL6CH8H25"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const appId = "onsell-124a8";
`;

// ファイルの中身を定義
const files = {
  'src/firebase.js': firebaseConfigCode,
  
  'src/components/UI.jsx': `import React from 'react';

export const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-64">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-400"></div>
  </div>
);

export const Badge = ({ children, type = 'neutral' }) => {
  const colors = {
    neutral: 'bg-gray-100 text-gray-600',
    orange: 'bg-orange-100 text-orange-700',
    green: 'bg-green-100 text-green-700',
    blue: 'bg-blue-100 text-blue-700',
    gold: 'bg-yellow-100 text-yellow-800 border border-yellow-200',
  };
  return (
    <span className={\`px-2 py-1 rounded-md text-xs font-medium \${colors[type]}\`}>
      {children}
    </span>
  );
};`,

  'src/components/Navigation.jsx': `import React, { useState } from 'react';
import { Heart, PlusCircle, Menu, X } from 'lucide-react';

export default function Navigation({ user, view, setView }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => setView('home')}>
            <Heart className="h-8 w-8 text-orange-400 fill-current mr-2" />
            <span className="text-xl font-bold text-stone-800 tracking-tight">恩Sell</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => setView('home')} className={\`text-stone-600 hover:text-orange-500 \${view === 'home' ? 'text-orange-500 font-bold' : ''}\`}>ホーム</button>
            <button onClick={() => setView('search')} className={\`text-stone-600 hover:text-orange-500 \${view === 'search' ? 'text-orange-500 font-bold' : ''}\`}>恩を探す</button>
            <button onClick={() => setView('post')} className={\`flex items-center text-stone-600 hover:text-orange-500 \${view === 'post' ? 'text-orange-500 font-bold' : ''}\`}>
              <PlusCircle className="w-4 h-4 mr-1" /> 恩を売る
            </button>
            {user ? (
              <div className="flex items-center space-x-4">
                <button onClick={() => setView('mypage')} className={\`flex items-center text-stone-600 hover:text-orange-500 \${view === 'mypage' ? 'text-orange-500 font-bold' : ''}\`}>
                  <img src={user.photoURL || "https://via.placeholder.com/30"} alt="" className="w-8 h-8 rounded-full border border-stone-200 mr-2" />
                  マイページ
                </button>
              </div>
            ) : (
              <button onClick={() => setView('login')} className="text-stone-600 font-medium">ログイン</button>
            )}
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-stone-600">
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-stone-100 px-4 pt-2 pb-4 space-y-2">
          <button onClick={() => {setView('home'); setMobileMenuOpen(false)}} className="block w-full text-left py-2 text-stone-600">ホーム</button>
          <button onClick={() => {setView('search'); setMobileMenuOpen(false)}} className="block w-full text-left py-2 text-stone-600">恩を探す</button>
          <button onClick={() => {setView('post'); setMobileMenuOpen(false)}} className="block w-full text-left py-2 text-stone-600">恩を売る</button>
          <button onClick={() => {setView('mypage'); setMobileMenuOpen(false)}} className="block w-full text-left py-2 text-stone-600">マイページ</button>
        </div>
      )}
    </nav>
  );
}`,

  'src/components/EnCard.jsx': `import React from 'react';
import { Monitor, MapPin, Sparkles } from 'lucide-react';
import { Badge } from './UI';

export default function EnCard({ en, onClick, navigateToProfile }) {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden cursor-pointer border border-stone-100 flex flex-col h-full"
    >
      <div className="h-32 bg-orange-50 flex items-center justify-center relative">
        <div className="text-4xl opacity-20">🤝</div>
        <div className="absolute top-3 right-3">
           {en.type === 'online' ? 
             <span className="bg-white/90 backdrop-blur text-blue-600 text-xs px-2 py-1 rounded-full flex items-center gap-1"><Monitor size={10}/> オンライン</span> : 
             <span className="bg-white/90 backdrop-blur text-green-600 text-xs px-2 py-1 rounded-full flex items-center gap-1"><MapPin size={10}/> 対面</span>
           }
        </div>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <Badge type="orange">{en.category}</Badge>
          <span className="text-stone-400 text-xs">{new Date(en.createdAt?.seconds * 1000).toLocaleDateString()}</span>
        </div>
        <h3 className="text-lg font-bold text-stone-800 mb-2 line-clamp-2">{en.title}</h3>
        <p className="text-stone-500 text-sm line-clamp-2 mb-4 flex-grow">{en.description}</p>
        
        <div className="pt-4 border-t border-stone-100 flex justify-between items-center">
          <div className="flex items-center hover:bg-stone-50 rounded-full pr-2 -ml-1 py-1 transition" onClick={(e) => navigateToProfile(en.createdBy, e)}>
            <img src={en.creatorIcon || "https://via.placeholder.com/24"} className="w-6 h-6 rounded-full mr-2" alt=""/>
            <span className="text-xs text-stone-600 truncate max-w-[100px]">{en.creatorName}</span>
          </div>
          <div className="text-sm font-bold text-orange-500 flex items-center">
            <Sparkles size={14} className="mr-1 fill-orange-500"/> 未来へ投資
          </div>
        </div>
      </div>
    </div>
  );
}`,

  'src/components/Modals.jsx': `import React, { useState } from 'react';
import { Camera, ImageIcon } from 'lucide-react';

export const ThanksModal = ({ onClose, onSubmit }) => {
  const [message, setMessage] = useState('');
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-sm w-full p-6 animate-in fade-in zoom-in duration-200">
        <h3 className="font-bold text-lg mb-2 text-center">お礼を伝える</h3>
        <p className="text-sm text-stone-500 mb-4 text-center">
          取引を完了します。<br/>
          相手のプロフィールに載る感謝の言葉を送りましょう。
        </p>
        <textarea 
          className="w-full border border-stone-200 rounded-lg p-3 mb-4 focus:ring-2 focus:ring-orange-400 outline-none" 
          rows={4}
          placeholder="本当に助かりました！いつか必ず恩返しします！"
          value={message}
          onChange={e => setMessage(e.target.value)}
        />
        <div className="flex gap-2">
           <button onClick={onClose} className="flex-1 py-2 text-stone-500 font-bold rounded-lg hover:bg-stone-100">キャンセル</button>
           <button onClick={() => onSubmit(message)} disabled={!message.trim()} className="flex-1 py-2 bg-orange-400 text-white font-bold rounded-lg hover:bg-orange-500 disabled:opacity-50">送信して完了</button>
        </div>
      </div>
    </div>
  );
};

export const CreateMemoryModal = ({ onClose, onSubmit }) => {
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80');
  const [comment, setComment] = useState('');

  const randomImages = [
    'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1511895426328-dc8714191300?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1525268771113-32d9e9021a54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1543807535-eceef0bc6599?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  ];

  const setRandomImage = () => {
    const random = randomImages[Math.floor(Math.random() * randomImages.length)];
    setImageUrl(random);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 animate-in fade-in zoom-in duration-200">
         <h3 className="text-xl font-bold text-stone-800 mb-4 flex items-center">
           <Camera className="mr-2 text-orange-500"/> 思い出を残す
         </h3>
         <p className="text-sm text-stone-500 mb-4">
           恩Sellでの出会いを写真に残しましょう。<br/>
           ※デモ用のため、ランダムな画像を設定できます。
         </p>

         <div className="mb-4 relative rounded-xl overflow-hidden h-48 bg-stone-100 flex items-center justify-center group">
           <img src={imageUrl} alt="Memory" className="w-full h-full object-cover" />
           <button onClick={setRandomImage} className="absolute bottom-3 right-3 bg-white/80 p-2 rounded-full text-stone-600 hover:bg-white shadow-sm">
             <ImageIcon size={16}/> 写真を変更
           </button>
         </div>

         <div className="mb-6">
           <label className="block text-sm font-bold text-stone-700 mb-1">ひとことコメント</label>
           <input 
             value={comment} 
             onChange={e => setComment(e.target.value)}
             className="w-full border border-stone-200 rounded-lg px-3 py-2"
             placeholder="楽しかった！また会いましょう！"
           />
         </div>

         <div className="flex gap-3">
           <button onClick={onClose} className="flex-1 py-2 text-stone-500 font-bold hover:bg-stone-50 rounded-lg">キャンセル</button>
           <button onClick={() => onSubmit({imageUrl, comment})} className="flex-1 py-2 bg-orange-400 text-white font-bold rounded-lg hover:bg-orange-500">保存する</button>
         </div>
      </div>
    </div>
  );
};`,

  'src/pages/Login.jsx': `import React, { useState } from 'react';
import { Heart } from 'lucide-react';

export default function Login({ handleLogin }) {
  const [name, setName] = useState('');
  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50 px-4">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-3xl shadow-lg">
        <div className="text-center">
          <Heart className="mx-auto h-12 w-12 text-orange-400" />
          <h2 className="mt-6 text-3xl font-extrabold text-stone-800">恩Sellへようこそ</h2>
          <p className="mt-2 text-sm text-stone-500">未来の有名人に、今のうちに恩を売っておきませんか？</p>
        </div>
        <div className="mt-8 space-y-6">
          <div>
            <label htmlFor="name" className="sr-only">ニックネーム</label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="appearance-none rounded-lg relative block w-full px-3 py-3 border border-stone-300 placeholder-stone-500 text-stone-900 focus:outline-none focus:ring-orange-500 focus:border-orange-500 focus:z-10 sm:text-sm"
              placeholder="ニックネームを入力"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="text-xs text-stone-400 text-center">
            ※デモ版のため、メールアドレス登録は不要です。<br/>名前だけで始められます。
          </div>
          <button
            onClick={() => handleLogin(name)}
            disabled={!name}
            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-full text-white bg-orange-400 hover:bg-orange-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 transition-all"
          >
            恩を売り始める
          </button>
        </div>
      </div>
    </div>
  );
}`,

  'src/pages/Home.jsx': `import React from 'react';
import { LoadingSpinner } from '../components/UI';
import EnCard from '../components/EnCard';

export default function Home({ loading, ens, setView, setSelectedEn, navigateToProfile }) {
  return (
    <div className="space-y-12 pb-12">
      <section className="relative bg-amber-50 rounded-3xl overflow-hidden mx-4 mt-6 p-8 sm:p-16 text-center">
        <div className="relative z-10 max-w-2xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold text-stone-800 mb-6 leading-tight">
            あなたの得意で、<br/>
            <span className="text-orange-500">未来の有名人</span>に恩を売ろう。
          </h1>
          <p className="text-stone-600 mb-8 leading-relaxed">
            恩Sell（おんセル）は、金銭ではなく「未来」に投資する<br className="hidden sm:block"/>
            新しいカタチのスキルシェアです。
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button onClick={() => setView('search')} className="px-8 py-3 bg-orange-400 text-white rounded-full font-bold shadow-lg hover:bg-orange-500 transition transform hover:-translate-y-0.5">
              恩の売り先を探す
            </button>
            <button onClick={() => setView('post')} className="px-8 py-3 bg-white text-orange-500 border-2 border-orange-400 rounded-full font-bold hover:bg-orange-50 transition">
              恩を出品する
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-bold text-stone-800">新着の恩（投資案件）</h2>
          <button onClick={() => setView('search')} className="text-orange-500 text-sm font-medium hover:underline">もっと見る</button>
        </div>
        {loading ? <LoadingSpinner /> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ens.slice(0, 6).map(en => (
              <EnCard 
                key={en.id} 
                en={en} 
                onClick={() => { setSelectedEn(en); setView('detail'); }}
                navigateToProfile={navigateToProfile}
              />
            ))}
            {ens.length === 0 && (
              <div className="col-span-full text-center py-12 bg-stone-50 rounded-xl text-stone-500">
                まだ投稿がありません。最初の恩を出しませんか？
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}`,

  'src/pages/Search.jsx': `import React, { useState } from 'react';
import EnCard from '../components/EnCard';

export default function Search({ ens, setView, setSelectedEn, navigateToProfile }) {
  const [filterCat, setFilterCat] = useState('all');
  const categories = ['すべて', '相談', '作業', 'デザイン', '暮らし', 'その他'];
  const filteredEns = ens.filter(en => filterCat === 'all' || filterCat === 'すべて' ? true : en.category === filterCat);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-stone-800 mb-6">恩を探す</h2>
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilterCat(cat)}
            className={\`px-4 py-2 rounded-full text-sm transition-colors \${
              filterCat === cat 
                ? 'bg-stone-800 text-white' 
                : 'bg-white border border-stone-200 text-stone-600 hover:bg-stone-50'
            }\`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEns.map(en => (
          <EnCard 
            key={en.id} 
            en={en}
            onClick={() => { setSelectedEn(en); setView('detail'); }}
            navigateToProfile={navigateToProfile}
          />
        ))}
      </div>
    </div>
  );
}`,

  'src/pages/Post.jsx': `import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function Post({ handlePostEn }) {
  const [formData, setFormData] = useState({
    title: '',
    category: '相談',
    description: '',
    time: '30分',
    type: 'online',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handlePostEn(formData);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="bg-white rounded-3xl shadow-sm p-8 border border-stone-100">
        <h2 className="text-2xl font-bold text-stone-800 mb-2 text-center">恩を出品する</h2>
        <p className="text-stone-500 text-center text-sm mb-8">あなたのスキルを未来への投資として提供しましょう</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">タイトル</label>
            <input required name="title" value={formData.title} onChange={handleChange} placeholder="例：就活のエントリーシート添削します" className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-orange-500 focus:border-orange-500" />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">カテゴリ</label>
              <select name="category" value={formData.category} onChange={handleChange} className="w-full px-4 py-2 border border-stone-300 rounded-lg">
                <option>相談</option>
                <option>作業</option>
                <option>デザイン</option>
                <option>暮らし</option>
                <option>その他</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">提供形式</label>
              <select name="type" value={formData.type} onChange={handleChange} className="w-full px-4 py-2 border border-stone-300 rounded-lg">
                <option value="online">オンライン</option>
                <option value="offline">対面</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">詳細な内容</label>
            <textarea required name="description" value={formData.description} onChange={handleChange} rows={5} placeholder="できることの詳細や、「こんな夢を持っている人を応援したい」などの想いを書きましょう" className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-orange-500 focus:border-orange-500" />
          </div>

          <div>
             <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">所要時間（目安）</label>
              <input name="time" value={formData.time} onChange={handleChange} placeholder="例：30分" className="w-full px-4 py-2 border border-stone-300 rounded-lg" />
            </div>
          </div>

          <div className="pt-4">
            <button type="submit" className="w-full py-3 px-4 bg-orange-400 text-white font-bold rounded-full shadow hover:bg-orange-500 transition flex items-center justify-center gap-2">
              <Sparkles size={18} /> この内容で恩を売る（無償）
            </button>
            <p className="text-xs text-stone-400 text-center mt-3">※金銭的なやり取りは発生しません。未来への投資です。</p>
          </div>
        </form>
      </div>
    </div>
  );
}`,

  'src/pages/Detail.jsx': `import React, { useState } from 'react';
import { Clock, User, Sparkles } from 'lucide-react';
import { Badge } from '../components/UI';

export default function Detail({ selectedEn, user, setView, handleApply, navigateToProfile }) {
  const [msg, setMsg] = useState('');
  if (!selectedEn) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button onClick={() => setView('home')} className="mb-4 text-stone-500 text-sm hover:text-orange-500 flex items-center">
         ← 戻る
      </button>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100">
            <div className="flex gap-2 mb-4">
              <Badge type="orange">{selectedEn.category}</Badge>
              <Badge type="neutral">{selectedEn.type === 'online' ? 'オンライン' : '対面'}</Badge>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-stone-800 mb-6">{selectedEn.title}</h1>
            <div className="prose prose-stone max-w-none text-stone-600 whitespace-pre-wrap">
              {selectedEn.description}
            </div>
            
            <div className="mt-8 pt-6 border-t border-stone-100 grid grid-cols-2 gap-4">
               <div className="flex items-center text-stone-600">
                  <Clock className="w-5 h-5 mr-2 text-stone-400"/>
                  <span>目安時間: {selectedEn.time}</span>
               </div>
               <div className="flex items-center text-stone-600">
                  <User className="w-5 h-5 mr-2 text-stone-400"/>
                  <span>募集: まだ空きあり</span>
               </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
           <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100 text-center">
              <div className="mb-6">
                <div className="inline-block p-3 bg-orange-50 rounded-full mb-3">
                  <Sparkles className="w-8 h-8 text-orange-500" />
                </div>
                <h3 className="font-bold text-stone-800 mb-1">お代は不要です</h3>
                <p className="text-xs text-stone-500">
                  代わりに、いつかビッグになってください。<br/>
                  「若い頃に恩を売った」と自慢させてください。
                </p>
              </div>
              
              {user && user.uid === selectedEn.createdBy ? (
                <div className="text-stone-500 text-sm bg-stone-100 py-2 rounded">自分の投稿です</div>
              ) : (
                <>
                  <textarea 
                    className="w-full border border-stone-200 rounded-lg p-2 text-sm mb-4" 
                    rows={3} 
                    placeholder="あなたの夢や、現状の課題を書いて応募しましょう"
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                  />
                  <button 
                    onClick={() => handleApply(msg)}
                    disabled={!msg}
                    className="w-full py-3 bg-orange-400 text-white font-bold rounded-full hover:bg-orange-500 disabled:opacity-50 transition shadow-md"
                  >
                    恩を受け取る（応募）
                  </button>
                </>
              )}
           </div>
           
           <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100 hover:border-orange-200 transition cursor-pointer" onClick={() => navigateToProfile(selectedEn.createdBy)}>
              <h3 className="font-bold text-stone-800 mb-4">投稿者（投資家）</h3>
              <div className="flex items-center">
                <img src={selectedEn.creatorIcon || "https://via.placeholder.com/40"} className="w-12 h-12 rounded-full mr-3" alt=""/>
                <div>
                  <div className="font-bold text-sm text-orange-600">{selectedEn.creatorName}</div>
                  <div className="text-xs text-stone-400">プロフィールを見る →</div>
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}`,

  'src/pages/MyPage.jsx': `import React, { useState, useEffect } from 'react';
import { LogOut, Save, Edit3, Link as LinkIcon, Tag, MessageCircle, ThumbsUp, CheckCircle, XCircle, Sparkles } from 'lucide-react';
import { ThanksModal } from '../components/Modals';

export default function MyPage({ 
  user, userProfile, signOut, auth, handleUpdateProfile, 
  myApplications, receivedApplications, memories, 
  setActiveChat, setView, handleUpdateStatus, handleSendThanks, navigateToProfile 
}) {
  const [tab, setTab] = useState('applied');
  const [isEditing, setIsEditing] = useState(false);
  const [showThanksModal, setShowThanksModal] = useState(null);
  const [editProfile, setEditProfile] = useState({
    displayName: user.displayName || '',
    photoURL: user.photoURL || '',
    bio: userProfile?.bio || '',
    tags: userProfile?.tags?.join(', ') || '',
    links: userProfile?.links?.join(', ') || ''
  });

  useEffect(() => {
    if (userProfile) {
      setEditProfile({
        displayName: user.displayName || '',
        photoURL: user.photoURL || '',
        bio: userProfile.bio || '',
        tags: userProfile.tags?.join(', ') || '',
        links: userProfile.links?.join(', ') || ''
      });
    }
  }, [userProfile, user]);

  const saveProfile = async () => {
    await handleUpdateProfile({
      displayName: editProfile.displayName,
      photoURL: editProfile.photoURL,
      bio: editProfile.bio,
      tags: editProfile.tags.split(',').map(t => t.trim()).filter(t => t),
      links: editProfile.links.split(',').map(l => l.trim()).filter(l => l)
    }, editProfile.photoURL);
    setIsEditing(false);
  };

  const StatusBadge = ({ status }) => {
    const map = {
      pending: { color: 'bg-yellow-100 text-yellow-700', label: '承認待ち' },
      approved: { color: 'bg-green-100 text-green-700', label: 'マッチ成立' },
      rejected: { color: 'bg-gray-100 text-gray-500', label: '見送り' },
      completed: { color: 'bg-blue-100 text-blue-700', label: '取引完了' }
    };
    const s = map[status] || map.pending;
    return <span className={\`text-xs px-2 py-1 rounded \${s.color}\`}>{s.label}</span>;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {showThanksModal && (
        <ThanksModal 
          onClose={() => setShowThanksModal(null)}
          onSubmit={(msg) => {
            const app = myApplications.find(a => a.id === showThanksModal);
            handleSendThanks(app.id, app.ownerId, msg);
            setShowThanksModal(null);
          }}
        />
      )}

      {/* Profile Section */}
      <div className="bg-white rounded-3xl shadow-sm border border-stone-100 overflow-hidden mb-8">
        <div className="h-24 bg-orange-100"></div>
        <div className="px-6 pb-6 relative">
          <div className="flex justify-between items-end -mt-10 mb-4">
            <img src={user.photoURL} alt="" className="w-20 h-20 rounded-full border-4 border-white shadow-sm bg-white object-cover"/>
            {isEditing ? (
              <div className="flex gap-2">
                <button onClick={() => setIsEditing(false)} className="text-sm text-stone-500 font-bold px-3 py-1.5 rounded-full hover:bg-stone-100">キャンセル</button>
                <button onClick={saveProfile} className="text-sm text-white bg-orange-400 font-bold px-4 py-1.5 rounded-full hover:bg-orange-500 flex items-center">
                  <Save size={14} className="mr-1"/> 保存
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <button onClick={(e) => navigateToProfile(user.uid, e)} className="text-sm text-orange-500 border border-orange-200 font-bold px-3 py-1.5 rounded-full hover:bg-orange-50 bg-white">
                   公開ページ確認
                </button>
                <button onClick={() => setIsEditing(true)} className="text-sm text-stone-500 border border-stone-200 font-bold px-3 py-1.5 rounded-full hover:bg-stone-50 flex items-center bg-white">
                  <Edit3 size={14} className="mr-1"/> 編集
                </button>
              </div>
            )}
          </div>

          {isEditing ? (
            <div className="space-y-4 animate-in fade-in duration-300">
               <div>
                 <label className="block text-xs font-bold text-stone-500 mb-1">プロフィール画像URL</label>
                 <div className="flex gap-2">
                    <input value={editProfile.photoURL} onChange={e => setEditProfile({...editProfile, photoURL: e.target.value})} className="flex-grow border border-stone-200 rounded p-2 text-sm" placeholder="https://..."/>
                    <img src={editProfile.photoURL} className="w-10 h-10 rounded-full bg-gray-100"/>
                 </div>
               </div>
               <div>
                 <label className="block text-xs font-bold text-stone-500 mb-1">表示名</label>
                 <input value={editProfile.displayName} onChange={e => setEditProfile({...editProfile, displayName: e.target.value})} className="w-full border border-stone-200 rounded p-2"/>
               </div>
               <div>
                 <label className="block text-xs font-bold text-stone-500 mb-1">自己紹介</label>
                 <textarea value={editProfile.bio} onChange={e => setEditProfile({...editProfile, bio: e.target.value})} className="w-full border border-stone-200 rounded p-2" rows={3}/>
               </div>
               <div>
                 <label className="block text-xs font-bold text-stone-500 mb-1">タグ (カンマ区切り)</label>
                 <input value={editProfile.tags} onChange={e => setEditProfile({...editProfile, tags: e.target.value})} className="w-full border border-stone-200 rounded p-2" placeholder="Web, デザイン, 学生..."/>
               </div>
               <div>
                 <label className="block text-xs font-bold text-stone-500 mb-1">SNSリンク (カンマ区切り)</label>
                 <input value={editProfile.links} onChange={e => setEditProfile({...editProfile, links: e.target.value})} className="w-full border border-stone-200 rounded p-2" placeholder="twitter.com/..., github.com/..."/>
               </div>
            </div>
          ) : (
            <div className="animate-in fade-in duration-300">
              <h2 className="text-xl font-bold text-stone-800 mb-2 break-words">{user.displayName}</h2>
              <p className="text-stone-600 text-sm mb-4 whitespace-pre-wrap">{userProfile?.bio || "プロフィールを設定して、あなたをアピールしましょう。"}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {userProfile?.tags?.map((tag, i) => (
                   <span key={i} className="bg-stone-100 text-stone-600 text-xs px-2 py-1 rounded-md flex items-center"><Tag size={10} className="mr-1"/>{tag}</span>
                ))}
              </div>

              {userProfile?.links?.length > 0 && (
                <div className="flex flex-wrap gap-3 text-xs text-blue-500">
                  {userProfile.links.map((link, i) => (
                    <div key={i} className="flex items-center hover:underline cursor-pointer"><LinkIcon size={12} className="mr-1"/>{link}</div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-stone-200 mb-6 overflow-x-auto">
        <button onClick={() => setTab('applied')} className={\`pb-3 px-4 font-medium text-sm whitespace-nowrap \${tab === 'applied' ? 'border-b-2 border-orange-400 text-orange-500' : 'text-stone-500'}\`}>受け取った恩（応募）</button>
        <button onClick={() => setTab('received')} className={\`pb-3 px-4 font-medium text-sm whitespace-nowrap \${tab === 'received' ? 'border-b-2 border-orange-400 text-orange-500' : 'text-stone-500'}\`}>売った恩（依頼） <span className="ml-1 bg-orange-100 text-orange-600 px-1.5 rounded-full text-xs">{receivedApplications.filter(a => a.status === 'pending').length}</span></button>
        <button onClick={() => setTab('memories')} className={\`pb-3 px-4 font-medium text-sm whitespace-nowrap \${tab === 'memories' ? 'border-b-2 border-orange-400 text-orange-500' : 'text-stone-500'}\`}>思い出アルバム</button>
      </div>

      <div className="min-h-[300px]">
        {tab === 'applied' && (
          <div className="space-y-4">
            {myApplications.length === 0 && <div className="text-stone-400 text-center py-8">まだ応募履歴がありません</div>}
            {myApplications.map(app => (
              <div key={app.id} className="bg-white p-4 rounded-xl border border-stone-100 flex flex-col gap-3">
                 <div className="flex justify-between items-start">
                   <div>
                     <div className="font-bold text-stone-800 mb-1">{app.enTitle}</div>
                     <div className="text-sm text-stone-500 mb-2">メッセージ: {app.message}</div>
                     <StatusBadge status={app.status} />
                   </div>
                   {/* Action Buttons */}
                   <div className="flex flex-col gap-2 items-end">
                     {app.status === 'approved' && (
                       <>
                         <button onClick={() => {setActiveChat(app); setView('chat');}} className="px-4 py-2 bg-orange-400 text-white rounded-lg text-sm font-bold hover:bg-orange-500 flex items-center">
                           <MessageCircle size={16} className="mr-1"/> チャット
                         </button>
                         <button onClick={() => setShowThanksModal(app.id)} className="px-4 py-2 bg-blue-50 text-blue-600 border border-blue-100 rounded-lg text-xs font-bold hover:bg-blue-100 flex items-center">
                           <ThumbsUp size={14} className="mr-1"/> お礼して完了
                         </button>
                       </>
                     )}
                     {app.status === 'completed' && (
                       <div className="text-xs text-blue-500 font-bold flex items-center"><CheckCircle size={14} className="mr-1"/> お礼済み</div>
                     )}
                   </div>
                 </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'received' && (
          <div className="space-y-4">
            {receivedApplications.length === 0 && <div className="text-stone-400 text-center py-8">まだ応募は来ていません</div>}
            {receivedApplications.map(app => (
              <div key={app.id} className="bg-white p-5 rounded-xl border border-stone-100 shadow-sm">
                <div className="flex justify-between items-start mb-3">
                  <div className="font-bold text-stone-800 text-lg">{app.enTitle} への応募</div>
                  <StatusBadge status={app.status} />
                </div>
                <div className="bg-stone-50 p-3 rounded-lg mb-4">
                  <div className="flex items-center mb-2 cursor-pointer hover:underline" onClick={(e) => navigateToProfile(app.applicantId, e)}>
                     <img src={app.applicantIcon} className="w-6 h-6 rounded-full mr-2"/>
                     <span className="text-sm font-bold">{app.applicantName}</span>
                  </div>
                  <p className="text-sm text-stone-600">"{app.message}"</p>
                </div>
                
                {app.status === 'pending' ? (
                  <div className="flex gap-3">
                    <button onClick={() => handleUpdateStatus(app.id, 'approved', app.enId)} className="flex-1 bg-orange-400 text-white py-2 rounded-lg font-bold text-sm hover:bg-orange-500 flex justify-center items-center gap-2">
                      <CheckCircle size={16}/> 承認してチャット
                    </button>
                    <button onClick={() => handleUpdateStatus(app.id, 'rejected', app.enId)} className="flex-1 bg-stone-200 text-stone-600 py-2 rounded-lg font-bold text-sm hover:bg-stone-300 flex justify-center items-center gap-2">
                      <XCircle size={16}/> 見送る
                    </button>
                  </div>
                ) : (
                  app.status === 'approved' || app.status === 'completed' ? (
                    <div className="flex gap-2">
                      <button onClick={() => {setActiveChat(app); setView('chat');}} className="flex-grow bg-orange-50 text-orange-600 border border-orange-200 py-2 rounded-lg font-bold text-sm hover:bg-orange-100 flex justify-center items-center gap-2">
                        <MessageCircle size={16}/> チャットを開く
                      </button>
                      {app.status === 'completed' && <div className="px-3 flex items-center text-blue-600 text-xs font-bold bg-blue-50 rounded-lg border border-blue-100">完了済</div>}
                    </div>
                  ) : null
                )}
              </div>
            ))}
          </div>
        )}

        {tab === 'memories' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {memories.length === 0 && (
               <div className="col-span-full text-center py-12 text-stone-400">
                 <div className="mb-4 text-4xl">📸</div>
                 <p>まだ思い出がありません。</p>
                 <p className="text-xs mt-2">マッチング相手と会った後に、チャット画面から「思い出」を作成できます。</p>
               </div>
            )}
            {memories.map(mem => (
              <div key={mem.id} className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden group">
                <div className="relative h-48 bg-stone-200">
                  <img src={mem.imageUrl} alt="Memory" className="w-full h-full object-cover transition duration-500 group-hover:scale-105"/>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <div className="text-white text-xs font-bold flex items-center">
                       <Sparkles size={12} className="mr-1 text-yellow-400"/> {new Date(mem.createdAt?.seconds * 1000).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-stone-800 font-bold text-sm mb-1">{mem.enTitle}</p>
                  <p className="text-stone-600 text-sm bg-stone-50 p-2 rounded-lg">"{mem.comment}"</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-12 pt-6 border-t border-stone-200 text-center">
         <button onClick={() => signOut(auth)} className="text-stone-400 hover:text-stone-600 text-sm flex items-center justify-center mx-auto">
          <LogOut size={16} className="mr-1"/> ログアウト
        </button>
      </div>
    </div>
  );
}`,

  'src/pages/Chat.jsx': `import React, { useState, useEffect } from 'react';
import { ChevronRight, Camera, Send } from 'lucide-react';
import { collection, addDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db, appId } from '../firebase';
import { CreateMemoryModal } from '../components/Modals';

export default function Chat({ user, activeChat, setView, handleCreateMemory }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [chatLoading, setChatLoading] = useState(true);
  const [showMemoryModal, setShowMemoryModal] = useState(false);
  
  useEffect(() => {
    if(!activeChat) return;
    const msgsRef = collection(db, 'artifacts', appId, 'public', 'data', 'messages');
    const unsub = onSnapshot(msgsRef, (snapshot) => {
      let msgs = snapshot.docs.map(d => ({id: d.id, ...d.data()}));
      msgs = msgs.filter(m => m.applicationId === activeChat.id);
      msgs.sort((a, b) => (a.createdAt?.seconds || 0) - (b.createdAt?.seconds || 0));
      setMessages(msgs);
      setChatLoading(false);
    });
    return () => unsub();
  }, [activeChat]);

  const sendMessage = async () => {
    if(!newMessage.trim()) return;
    try {
      await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'messages'), {
        applicationId: activeChat.id,
        senderId: user.uid,
        text: newMessage,
        createdAt: serverTimestamp()
      });
      setNewMessage('');
    } catch(e) {
      console.error(e);
    }
  };

  if (!activeChat) return <div className="p-8 text-center">チャットを選択してください</div>;

  return (
    <div className="max-w-2xl mx-auto h-[calc(100vh-80px)] flex flex-col bg-white shadow-sm md:border-x border-stone-100 relative">
      {showMemoryModal && <CreateMemoryModal onClose={() => setShowMemoryModal(false)} onSubmit={handleCreateMemory} />}
      
      <div className="p-4 border-b border-stone-100 flex items-center justify-between bg-white sticky top-0">
        <div className="flex items-center">
          <button onClick={() => setView('mypage')} className="mr-2 text-stone-400 md:hidden"><ChevronRight className="rotate-180"/></button>
          <div>
            <h3 className="font-bold text-stone-800">{activeChat.enTitle}</h3>
            <div className="text-xs text-stone-400">パートナーと相談中</div>
          </div>
        </div>
        <button onClick={() => setShowMemoryModal(true)} className="flex items-center gap-1 bg-orange-100 text-orange-600 px-3 py-1.5 rounded-full text-xs font-bold hover:bg-orange-200 transition">
          <Camera size={14} /> 思い出を残す
        </button>
      </div>
      
      <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-stone-50">
        {chatLoading && <div className="text-center text-stone-400 text-xs">読み込み中...</div>}
        {messages.map(m => {
          const isMe = m.senderId === user.uid;
          return (
            <div key={m.id} className={\`flex \${isMe ? 'justify-end' : 'justify-start'}\`}>
              <div className={\`max-w-[70%] rounded-2xl px-4 py-2 text-sm \${isMe ? 'bg-orange-400 text-white rounded-tr-none' : 'bg-white text-stone-800 shadow-sm rounded-tl-none'}\`}>
                {m.text}
              </div>
            </div>
          )
        })}
        {messages.length === 0 && !chatLoading && (
          <div className="text-center text-stone-400 text-sm mt-10">
            メッセージを送って相談を始めましょう。<br/>
            「承認ありがとうございます！将来出世払いで返します！」
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-stone-100">
        <div className="flex items-center gap-2">
          <input 
            className="flex-grow border border-stone-200 rounded-full px-4 py-2 focus:outline-none focus:border-orange-400"
            placeholder="メッセージを入力..."
            value={newMessage}
            onChange={e => setNewMessage(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
          />
          <button onClick={sendMessage} className="p-2 bg-orange-400 text-white rounded-full hover:bg-orange-500">
            <Send size={18}/>
          </button>
        </div>
      </div>
    </div>
  );
}`,

  'src/pages/UserProfile.jsx': `import React, { useState, useEffect } from 'react';
import { doc, getDoc, collection, getDocs } from 'firebase/firestore';
import { db, appId } from '../firebase';
import { Award, Tag, Link as LinkIcon, Sparkles, ThumbsUp } from 'lucide-react';
import { LoadingSpinner } from '../components/UI';

export default function UserProfile({ viewingUserId, setView, setSelectedEn }) {
  const [profileData, setProfileData] = useState(null);
  const [userEns, setUserEns] = useState([]);
  const [completedCount, setCompletedCount] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);

  useEffect(() => {
    if (!viewingUserId) return;
    
    const fetchData = async () => {
      setIsLoadingProfile(true);
      
      // Profile
      const profileDoc = await getDoc(doc(db, 'artifacts', appId, 'users', viewingUserId, 'profile', 'main'));
      
      // Fetch Completed Deals (Trust Score)
      const appsRef = collection(db, 'artifacts', appId, 'public', 'data', 'applications');
      const allAppsSnap = await getDocs(appsRef);
      const allApps = allAppsSnap.docs.map(d => d.data());
      const completed = allApps.filter(a => a.ownerId === viewingUserId && a.status === 'completed').length;
      const lastEn = allApps.find(a => a.ownerId === viewingUserId);

      setCompletedCount(completed);

      // Fetch Reviews
      const reviewsRef = collection(db, 'artifacts', appId, 'public', 'data', 'reviews');
      const reviewsSnap = await getDocs(reviewsRef);
      const userReviews = reviewsSnap.docs.map(d => d.data())
        .filter(r => r.toUserId === viewingUserId)
        .sort((a, b) => b.createdAt - a.createdAt);
      setReviews(userReviews);

      // Fetch Active Ens
      const ensRef = collection(db, 'artifacts', appId, 'public', 'data', 'ens');
      const ensSnap = await getDocs(ensRef);
      const uEns = ensSnap.docs.map(d => d.data())
        .filter(e => e.createdBy === viewingUserId && e.status === 'open');
      setUserEns(uEns);

      const fallbackName = lastEn?.ownerName || "ユーザー";
      
      setProfileData({
        ...profileDoc.data(),
        displayName: profileDoc.data()?.displayName || fallbackName, 
      });
      setIsLoadingProfile(false);
    };
    fetchData();
  }, [viewingUserId]);

  if (isLoadingProfile) return <LoadingSpinner />;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button onClick={() => setView('home')} className="mb-4 text-stone-500 text-sm hover:text-orange-500 flex items-center">
         ← 戻る
      </button>
      
      {/* Profile Header */}
      <div className="bg-white rounded-3xl shadow-sm border border-stone-100 mb-8 p-8">
         <div className="flex flex-col md:flex-row items-start gap-6 mb-6">
           <img src={profileData?.photoURL || "https://api.dicebear.com/7.x/avataaars/svg?seed=User"} className="w-24 h-24 rounded-full bg-stone-100 object-cover shadow-sm"/>
           <div className="flex-1">
              <h1 className="text-2xl font-bold text-stone-800 break-words">{profileData?.displayName || "ユーザー"}</h1>
              <div className="flex gap-2 mt-2">
                 <div className="flex items-center bg-orange-100 text-orange-700 px-2 py-1 rounded-md text-xs font-bold">
                   <Award size={12} className="mr-1"/> 恩売り実績: {completedCount}件
                 </div>
              </div>
           </div>
         </div>
         
         <p className="text-stone-600 whitespace-pre-wrap mb-6 max-w-2xl">{profileData?.bio || "自己紹介はまだありません。"}</p>
         
         <div className="flex flex-wrap gap-2 mb-4">
           {profileData?.tags?.map((tag, i) => (
               <span key={i} className="bg-stone-100 text-stone-600 text-xs px-2 py-1 rounded-md flex items-center"><Tag size={10} className="mr-1"/>{tag}</span>
           ))}
         </div>
         {profileData?.links?.length > 0 && (
             <div className="flex flex-wrap gap-3 text-xs text-blue-500">
               {profileData.links.map((link, i) => (
                 <div key={i} className="flex items-center hover:underline cursor-pointer"><LinkIcon size={12} className="mr-1"/>{link}</div>
               ))}
             </div>
         )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Active Listings */}
        <div>
          <h2 className="text-lg font-bold text-stone-800 mb-4 flex items-center"><Sparkles className="mr-2 text-orange-400" size={20}/> 出品中の恩</h2>
          <div className="space-y-4">
            {userEns.length === 0 && <div className="text-stone-400 text-sm">現在出品中の恩はありません。</div>}
            {userEns.map((en, i) => (
              <div key={i} className="bg-white p-4 rounded-xl border border-stone-100 shadow-sm hover:shadow-md transition cursor-pointer" onClick={() => { setSelectedEn(en); setView('detail'); }}>
                <div className="text-xs text-stone-400 mb-1">{en.category}</div>
                <div className="font-bold text-stone-800 mb-2">{en.title}</div>
                <div className="text-xs text-orange-500 font-bold">未来への投資</div>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews (Thank Yous) */}
        <div>
           <h2 className="text-lg font-bold text-stone-800 mb-4 flex items-center"><ThumbsUp className="mr-2 text-orange-400" size={20}/> もらった感謝の声</h2>
           <div className="space-y-4">
             {reviews.length === 0 && <div className="text-stone-400 text-sm">まだ感謝の声はありません。</div>}
             {reviews.map((rev, i) => (
               <div key={i} className="bg-white p-4 rounded-xl border border-stone-100 shadow-sm">
                  <p className="text-stone-600 text-sm mb-3">"{rev.message}"</p>
                  <div className="flex items-center justify-end">
                     <span className="text-xs text-stone-400 mr-2">from</span>
                     <img src={rev.fromUserIcon} className="w-6 h-6 rounded-full mr-1"/>
                     <span className="text-xs font-bold text-stone-600">{rev.fromUserName}</span>
                  </div>
               </div>
             ))}
           </div>
        </div>
      </div>

    </div>
  );
}`,

  'src/App.jsx': `import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signInAnonymously, signOut, updateProfile } from 'firebase/auth';
import { collection, addDoc, doc, updateDoc, setDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { auth, db, appId } from './firebase';

// Components
import Navigation from './components/Navigation';
import { LoadingSpinner } from './components/UI';

// Pages
import Login from './pages/Login';
import Home from './pages/Home';
import Search from './pages/Search';
import Post from './pages/Post';
import Detail from './pages/Detail';
import MyPage from './pages/MyPage';
import Chat from './pages/Chat';
import UserProfile from './pages/UserProfile';

export default function OnSellApp() {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null); 
  const [view, setView] = useState('home'); 
  const [loading, setLoading] = useState(true);
  const [ens, setEns] = useState([]);
  const [selectedEn, setSelectedEn] = useState(null);
  const [viewingUserId, setViewingUserId] = useState(null);
  const [myApplications, setMyApplications] = useState([]);
  const [receivedApplications, setReceivedApplications] = useState([]);
  const [memories, setMemories] = useState([]);
  const [activeChat, setActiveChat] = useState(null);

  // --- Auth & Data Initialization ---
  useEffect(() => {
    const initAuth = async () => {
      try {
        await signInAnonymously(auth);
      } catch (error) {
        console.error("Login failed:", error);
      }
    };
    initAuth();

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (!currentUser) setView('login');
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // --- Data Fetching ---
  useEffect(() => {
    if (!user) return;

    const profileRef = doc(db, 'artifacts', appId, 'users', user.uid, 'profile', 'main');
    const unsubProfile = onSnapshot(profileRef, (doc) => {
      if (doc.exists()) {
        setUserProfile(doc.data());
      } else {
        setUserProfile({ bio: '', tags: [], links: [] });
      }
    });

    const ensRef = collection(db, 'artifacts', appId, 'public', 'data', 'ens');
    const unsubEns = onSnapshot(ensRef, (snapshot) => {
      const enList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      const activeEns = enList
        .filter(en => en.status === 'open')
        .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
      setEns(activeEns);
    });

    const appsRef = collection(db, 'artifacts', appId, 'public', 'data', 'applications');
    const unsubApps = onSnapshot(appsRef, (snapshot) => {
      const appList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMyApplications(appList.filter(app => app.applicantId === user.uid));
      setReceivedApplications(appList.filter(app => app.ownerId === user.uid));
    });

    const memoriesRef = collection(db, 'artifacts', appId, 'public', 'data', 'memories');
    const unsubMemories = onSnapshot(memoriesRef, (snapshot) => {
      const memList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      const myMems = memList.filter(m => m.userIds && m.userIds.includes(user.uid));
      myMems.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
      setMemories(myMems);
    });

    return () => {
      unsubProfile();
      unsubEns();
      unsubApps();
      unsubMemories();
    };
  }, [user]);

  // --- Actions ---
  const handleLogin = async (username) => {
    if (auth.currentUser) {
      await updateProfile(auth.currentUser, {
        displayName: username,
        photoURL: \`https://api.dicebear.com/7.x/avataaars/svg?seed=\${username}\`
      });
      await setDoc(doc(db, 'artifacts', appId, 'users', auth.currentUser.uid, 'profile', 'main'), {
        bio: 'よろしくお願いします！',
        tags: ['初心者'],
        links: []
      });
      setView('home');
    }
  };

  const handleUpdateProfile = async (profileData, photoURL) => {
    if (!user) return;
    if (photoURL && photoURL !== user.photoURL) {
      await updateProfile(auth.currentUser, { photoURL: photoURL });
    }
    await setDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'profile', 'main'), profileData, { merge: true });
    alert("プロフィールを更新しました");
  };

  const handlePostEn = async (enData) => {
    if (!user) return;
    try {
      await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'ens'), {
        ...enData,
        createdBy: user.uid,
        creatorName: user.displayName || '名無しさん',
        creatorIcon: user.photoURL,
        createdAt: serverTimestamp(),
        status: 'open',
        applicantCount: 0
      });
      setView('home');
    } catch (e) {
      console.error("Error adding document: ", e);
      alert("投稿に失敗しました");
    }
  };

  const handleApply = async (message) => {
    if (!user || !selectedEn) return;
    try {
      await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'applications'), {
        enId: selectedEn.id,
        enTitle: selectedEn.title,
        ownerId: selectedEn.createdBy,
        applicantId: user.uid,
        applicantName: user.displayName,
        applicantIcon: user.photoURL,
        message: message,
        status: 'pending',
        createdAt: serverTimestamp()
      });
      alert("応募が完了しました！");
      setView('mypage');
    } catch (e) { console.error(e); }
  };

  const handleUpdateStatus = async (appIdArg, newStatus, enId) => {
    try {
      const appRef = doc(db, 'artifacts', appId, 'public', 'data', 'applications', appIdArg);
      await updateDoc(appRef, { status: newStatus });
      if (newStatus === 'approved') alert("承認しました！チャットが可能になります。");
    } catch (e) { console.error(e); }
  };

  const handleCreateMemory = async (memoryData) => {
    if (!user || !activeChat) return;
    try {
      const partnerId = activeChat.ownerId === user.uid ? activeChat.applicantId : activeChat.ownerId;
      await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'memories'), {
        ...memoryData,
        applicationId: activeChat.id,
        enTitle: activeChat.enTitle,
        userIds: [user.uid, partnerId],
        createdBy: user.uid,
        createdAt: serverTimestamp()
      });
      alert("思い出を保存しました！");
      setView('mypage');
    } catch (e) { console.error(e); }
  };

  const handleSendThanks = async (applicationId, toUserId, message) => {
    try {
      await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'reviews'), {
        fromUserId: user.uid,
        fromUserName: user.displayName,
        fromUserIcon: user.photoURL,
        toUserId: toUserId,
        applicationId: applicationId,
        message: message,
        createdAt: serverTimestamp()
      });
      const appRef = doc(db, 'artifacts', appId, 'public', 'data', 'applications', applicationId);
      await updateDoc(appRef, { status: 'completed' });
      alert("お礼を送りました！取引完了です。");
      setView('mypage');
    } catch(e) { console.error(e); }
  };

  const navigateToProfile = (userId, e) => {
    e?.stopPropagation();
    setViewingUserId(userId);
    setView('userProfile');
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-stone-50"><LoadingSpinner/></div>;
  if (view === 'login' && !user) return <Login handleLogin={handleLogin} />;

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800 pb-20 md:pb-0">
      <Navigation user={user} view={view} setView={setView} />
      <main>
        {view === 'home' && <Home loading={loading} ens={ens} setView={setView} setSelectedEn={setSelectedEn} navigateToProfile={navigateToProfile} />}
        {view === 'search' && <Search ens={ens} setView={setView} setSelectedEn={setSelectedEn} navigateToProfile={navigateToProfile} />}
        {view === 'post' && <Post handlePostEn={handlePostEn} />}
        {view === 'detail' && <Detail selectedEn={selectedEn} user={user} setView={setView} handleApply={handleApply} navigateToProfile={navigateToProfile} />}
        {view === 'mypage' && <MyPage user={user} userProfile={userProfile} signOut={() => signOut(auth)} auth={auth} handleUpdateProfile={handleUpdateProfile} myApplications={myApplications} receivedApplications={receivedApplications} memories={memories} setActiveChat={setActiveChat} setView={setView} handleUpdateStatus={handleUpdateStatus} handleSendThanks={handleSendThanks} navigateToProfile={navigateToProfile} />}
        {view === 'chat' && <Chat user={user} activeChat={activeChat} setView={setView} handleCreateMemory={handleCreateMemory} />}
        {view === 'userProfile' && <UserProfile viewingUserId={viewingUserId} setView={setView} setSelectedEn={setSelectedEn} />}
      </main>
    </div>
  );
}`
};

// ディレクトリを作成する関数
const createDir = (dirPath) => {
  const fullPath = path.join(__dirname, dirPath);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log(\`Created directory: \${dirPath}\`);
  }
};

// ファイルを作成する関数
const createFile = (filePath, content) => {
  const fullPath = path.join(__dirname, filePath);
  fs.writeFileSync(fullPath, content);
  console.log(\`Created file: \${filePath}\`);
};

// メイン処理
console.log('Starting setup...');

// ディレクトリ作成
createDir('src/components');
createDir('src/pages');

// ファイル作成
Object.entries(files).forEach(([path, content]) => {
  createFile(path, content);
});

console.log('Setup complete! You can now delete setup.js');