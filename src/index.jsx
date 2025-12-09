// index.jsx (사용자 제공 파일)
import React, { useState, useEffect, useMemo } from 'react';
import { Search, TrendingUp, MapPin, Bell, ChevronRight, Home, Building, FileText, Users, Sparkles, Star, Calendar, Heart, Play, BarChart3, DollarSign, MessageCircle, X, Zap, Award, Shield, Target, Cpu, Globe, BookOpen, Eye, TrendingDown } from 'lucide-react';

const KoreaRealEstate = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [aiInsight, setAiInsight] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('서울');
  const [selectedType, setSelectedType] = useState('재개발');
  const [viewerCount, setViewerCount] = useState(1247);
  const [savedProperties, setSavedProperties] = useState([]);
  const [notifications, setNotifications] = useState(3);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [showChatbot, setShowChatbot] = useState(false);
  const [priceFilter, setPriceFilter] = useState('all');

  const userProfile = {
    name: '윤종수',
    interests: ['강남', '재개발'],
    searchHistory: ['강남 재개발', '판교 분양권'],
    portfolio: ['강남구', '서초구']
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setViewerCount(prev => Math.max(1000, prev + Math.floor(Math.random() * 20) - 10));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const aiFeatures = [
    { id: 1, icon: Cpu, title: 'AI 정책 예측 시뮬레이션', description: '미래 정책 변화가 내 자산에 미칠 영향을 AI가 실시간 분석', badge: 'AI Policy Horizon', color: 'from-blue-600 to-indigo-600' },
    { id: 2, icon: Target, title: '초개인화 투자 로드맵', description: '나만의 포트폴리오 관리와 최적 매매 타이밍 AI 알림', badge: 'My AI Portfolio', color: 'from-purple-600 to-pink-600' },
    { id: 3, icon: Eye, title: 'VR/AR 가상 시뮬레이션', description: '미래 조감도를 VR로 체험하고 일조량·조망권 AR 분석', badge: 'Proptech Lab', color: 'from-green-600 to-teal-600' },
    { id: 4, icon: Award, title: 'AI ESG Living Score', description: '환경·사회·거버넌스 측면의 주거 지속가능성 평가', badge: 'ESG Score', color: 'from-amber-600 to-orange-600' },
    { id: 5, icon: BookOpen, title: 'AI 아카데미', description: '초보부터 전문가까지 맞춤형 AI 기반 교육 콘텐츠', badge: 'Education', color: 'from-red-600 to-rose-600' },
    { id: 6, icon: Globe, title: 'B2B/B2G 솔루션', description: '지자체·건설사 대상 AI 기반 도시재생 컨설팅', badge: 'Enterprise', color: 'from-slate-600 to-gray-600' }
  ];

  const allProperties = [
    { id: 1, title: '강남 재개발 프리미엄 단지', location: '서울 강남구', type: '재개발', price: 12.5, priceText: '12억 5천', area: '84㎡', aiScore: 92, esgScore: 88, tags: ['한강뷰', '역세권', '학군'], priceChange: '+7.2%', consultant: '김재개발', policyImpact: '+2.3%' },
    { id: 2, title: '판교 신규 분양권', location: '경기 성남시', type: '분양권', price: 9.8, priceText: '9억 8천', area: '99㎡', aiScore: 88, esgScore: 90, tags: ['신축', 'IT밸리'], priceChange: '+5.8%', consultant: '박분양', policyImpact: '+1.8%' },
    { id: 3, title: '해운대 재건축 오션뷰', location: '부산 해운대구', type: '재건축', price: 15, priceText: '15억', area: '120㎡', aiScore: 95, esgScore: 92, tags: ['해변', '초고층'], priceChange: '+9.1%', consultant: '이재건축', policyImpact: '+3.1%' },
    { id: 4, title: '여의도 재건축 한강뷰', location: '서울 영등포구', type: '재건축', price: 18, priceText: '18억', area: '135㎡', aiScore: 93, esgScore: 89, tags: ['금융중심', '한강'], priceChange: '+8.5%', consultant: '윤종수', policyImpact: '+2.8%' },
    { id: 5, title: '분당 신도시 분양권', location: '경기 성남시', type: '분양권', price: 7.2, priceText: '7억 2천', area: '74㎡', aiScore: 85, esgScore: 87, tags: ['신축', '역세권'], priceChange: '+4.2%', consultant: '박분양', policyImpact: '+1.5%' },
    { id: 6, title: '서초 재개발 신축', location: '서울 서초구', type: '재개발', price: 14, priceText: '14억', area: '95㎡', aiScore: 90, esgScore: 91, tags: ['학군', '교통'], priceChange: '+6.5%', consultant: '김재개발', policyImpact: '+2.1%' }
  ];

  const filteredProperties = useMemo(() => {
    let filtered = allProperties;
    if (priceFilter === 'under10') {
      filtered = filtered.filter(p => p.price < 10);
    } else if (priceFilter === '10to15') {
      filtered = filtered.filter(p => p.price >= 10 && p.price < 15);
    } else if (priceFilter === 'over15') {
      filtered = filtered.filter(p => p.price >= 15);
    }
    return filtered;
  }, [priceFilter]);

  const policyUpdates = [
    { id: 1, title: 'DSR 규제 완화 예상', impact: '+7%', category: '대출규제', date: '2026년 예상', icon: TrendingUp, color: 'text-green-600' },
    { id: 2, title: '종부세 기준 상향', impact: '-3%', category: '세제', date: '2025년 Q2', icon: TrendingDown, color: 'text-red-600' },
    { id: 3, title: '재건축 초과이익 환수제 완화', impact: '+5%', category: '재건축', date: '2025년 하반기', icon: TrendingUp, color: 'text-green-600' }
  ];

  useEffect(() => {
    const personalizedInsights = [
      `🎯 ${userProfile.name}님의 관심 지역 ${selectedRegion}에서 ${selectedType} 물건 신규 등록!`,
      `📊 AI 분석: ${selectedRegion} ${selectedType}이 3개월 내 평균 7.2% 상승 예상`,
      `🔮 정책 시뮬레이션: DSR 완화 시 회원님 포트폴리오 +12% 예상`,
      `💡 맞춤 추천: ${userProfile.interests[0]}권 역세권 매물이 회원님에게 최적`,
      `🌱 ESG 알림: ${userProfile.portfolio[0]} 녹지비율 상승으로 장기 가치 상승`,
      `🔥 급상승: ${userProfile.searchHistory[0]} 검색량 +45% (투자 관심 증가)`
    ];
    setAiInsight(personalizedInsights[Math.floor(Math.random() * personalizedInsights.length)]);
  }, [selectedRegion, selectedType]);

  const toggleSaveProperty = (id) => {
    setSavedProperties(prev => prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]);
  };

  const handleVRExperience = (propertyTitle) => {
    alert(`🥽 VR 뷰어 실행 중...\n\n"${propertyTitle}"\n\n실제 서비스에서는:\n✓ 360° 파노라마 뷰\n✓ 일조량 AR 시뮬레이션\n✓ 조망권 실시간 분석\n✓ 음미도체 공간 가치 평가`);
  };

  const handleCourseEnroll = (course) => {
    alert(`📚 수강 신청\n\n과정: ${course}\n\n실제 서비스에서는:\n✓ 결제 시스템 연동\n✓ 강의 예약 확인\n✓ 학습 진도 추적\n✓ 수료증 발급`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <header className="bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 shadow-2xl border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-white">
                KOREA<span className="bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-600 bg-clip-text text-transparent font-extrabold">부동산</span>.com
              </h1>
              <p className="text-xs text-blue-200">AI 기반 통합 부동산 전문가 플랫폼</p>
            </div>
            <div className="flex items-center space-x-3">
              <button onClick={() => setShowNotificationModal(!showNotificationModal)} className="relative p-2 hover:bg-white/10 rounded-lg transition">
                <Bell className="w-5 h-5 text-white" />
                {notifications > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">{notifications}</span>}
              </button>
              {!isLoggedIn ? (
                <>
                  <button onClick={() => setIsLoggedIn(true)} className="px-4 py-2 text-sm text-white hover:text-amber-400 transition">로그인</button>
                  <button onClick={() => setIsLoggedIn(true)} className="px-4 py-2 text-sm text-white hover:text-amber-400 transition">무료가입</button>
                </>
              ) : (
                <div className="flex items-center space-x-2 px-3 py-2 bg-white/10 backdrop-blur rounded-lg border border-white/20">
                  <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center text-white font-bold shadow">윤</div>
                  <span className="text-sm font-medium text-white">{userProfile.name}님</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {showNotificationModal && (
        <div className="fixed top-20 right-4 w-80 bg-white rounded-xl shadow-2xl border z-50 p-4">
          <div className="flex justify-between mb-3">
            <h3 className="font-bold">🔔 AI 알림센터</h3>
            <button onClick={() => setShowNotificationModal(false)}><X className="w-5 h-5" /></button>
          </div>
          <div className="space-y-3">
            <div className="p-3 bg-green-50 rounded-lg border-l-4 border-green-600 cursor-pointer hover:bg-green-100">
              <p className="text-sm font-medium">🎯 DSR 완화 예상 - 자산가치 +7% 예측</p>
              <p className="text-xs text-slate-600 mt-1">15분 전</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-600 cursor-pointer hover:bg-blue-100">
              <p className="text-sm font-medium">📊 관심 매물 최적 매도 타이밍</p>
              <p className="text-xs text-slate-600 mt-1">1시간 전</p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white py-3 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 flex items-center space-x-2 animate-pulse">
          <Sparkles className="w-5 h-5" />
          <span className="text-sm font-medium">{aiInsight}</span>
        </div>
      </div>

      <nav className="bg-white border-b sticky top-16 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-4 overflow-x-auto">
            {[
              { id: 'home', label: '홈', icon: Home },
              { id: 'ai-features', label: 'AI기능', icon: Cpu },
              { id: 'properties', label: '매물정보', icon: Building },
              { id: 'academy', label: 'AI아카데미', icon: BookOpen },
              { id: 'about', label: '회사소개', icon: FileText }
            ].map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center space-x-2 py-3 px-2 border-b-2 whitespace-nowrap transition ${activeTab === tab.id ? 'border-blue-600 text-blue-600' : 'border-transparent hover:text-blue-600'}`}>
                <tab.icon className="w-4 h-4" />
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'home' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl shadow-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48"></div>
              <div className="relative z-10">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">🚀 AI가 예측하는 부동산의 미래</h2>
                <p className="text-lg mb-6 text-blue-100">정책 시뮬레이션부터 ESG 평가까지, 대한민국 최초 AI 통합 플랫폼</p>
                <div className="flex flex-wrap gap-3">
                  <button onClick={() => setActiveTab('ai-features')} className="px-6 py-3 bg-white text-blue-600 rounded-xl font-bold hover:shadow-xl transition">AI 기능 둘러보기</button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-2xl font-bold mb-6 flex items-center space-x-2">
                <Zap className="w-7 h-7 text-amber-500" />
                <span>AI 핵심 기능</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {aiFeatures.map(feature => (
                  <div key={feature.id} className="group cursor-pointer border-2 border-slate-200 rounded-xl p-5 hover:shadow-xl hover:border-blue-400 transition">
                    <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition`}>
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">{feature.badge}</span>
                    <h4 className="font-bold mt-2 group-hover:text-blue-600 transition">{feature.title}</h4>
                    <p className="text-sm text-slate-600 mt-1">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">🎯 AI 추천 프리미엄 매물</h3>
                <select 
                  value={priceFilter} 
                  onChange={(e) => setPriceFilter(e.target.value)}
                  className="px-3 py-2 border-2 rounded-lg text-sm"
                >
                  <option value="all">전체 가격</option>
                  <option value="under10">10억 미만</option>
                  <option value="10to15">10억~15억</option>
                  <option value="over15">15억 이상</option>
                </select>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {filteredProperties.slice(0, 3).map(p => (
                  <div key={p.id} className="border-2 rounded-xl p-4 hover:shadow-2xl hover:border-blue-400 transition group">
                    <div className="flex justify-between mb-3">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">{p.type}</span>
                      <button onClick={() => toggleSaveProperty(p.id)}>
                        <Heart className={`w-5 h-5 ${savedProperties.includes(p.id) ? 'fill-red-500 text-red-500' : 'text-slate-400'}`} />
                      </button>
                    </div>
                    <h4 className="font-bold mb-2 group-hover:text-blue-600 transition">{p.title}</h4>
                    <p className="text-sm text-slate-600 mb-3 flex items-center">
                      <MapPin className="w-3 h-3 mr-1" />
                      {p.location}
                    </p>
                    <div className="flex items-baseline space-x-2 mb-3">
                      <span className="text-2xl font-bold text-blue-600">{p.priceText}</span>
                      <span className="text-sm font-bold text-red-600">{p.priceChange}</span>
                    </div>
                    
                    <div className="space-y-2 mb-3">
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-600">AI 투자점수</span>
                          <span className="font-bold text-blue-600">{p.aiScore}점</span>
                        </div>
                        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-600" style={{ width: `${p.aiScore}%` }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-600">ESG 지속가능성</span>
                          <span className="font-bold text-green-600">{p.esgScore}점</span>
                        </div>
                        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-green-500 to-teal-600" style={{ width: `${p.esgScore}%` }}></div>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">상세보기</button>
                      <button 
                        onClick={() => handleVRExperience(p.title)}
                        className="px-3 py-2 border-2 border-blue-600 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-50"
                      >
                        VR
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ai-features' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-8 text-white">
              <h2 className="text-3xl font-bold mb-4">🤖 AI 혁신 기능</h2>
              <p className="text-lg text-indigo-100">대한민국 최초, AI 기반 부동산 통합 솔루션</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {aiFeatures.map(feature => (
                <div key={feature.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition group">
                  <div className="flex items-start space-x-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition shadow-lg`}>
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-xl font-bold group-hover:text-blue-600 transition">{feature.title}</h3>
                      </div>
                      <p className="text-slate-600 mb-4">{feature.description}</p>
                      <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition">
                        자세히 보기
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'properties' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">🏢 AI 추천 매물 ({filteredProperties.length}건)</h2>
              <select 
                value={priceFilter} 
                onChange={(e) => setPriceFilter(e.target.value)}
                className="px-4 py-2 border-2 rounded-lg"
              >
                <option value="all">전체 가격</option>
                <option value="under10">10억 미만</option>
                <option value="10to15">10~15억</option>
                <option value="over15">15억 이상</option>
              </select>
            </div>
            {filteredProperties.map(p => (
              <div key={p.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
                <div className="flex justify-between flex-wrap gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{p.title}</h3>
                    <p className="text-slate-600 mb-3">{p.location} • {p.area}</p>
                    <div className="flex gap-2 mb-3">
                      {p.tags.map(tag => <span key={tag} className="px-2 py-1 bg-slate-100 rounded text-xs">#{tag}</span>)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-blue-600 mb-2">{p.priceText}</div>
                    <div className="text-lg font-bold text-red-600">{p.priceChange}</div>
                  </div>
                </div>
                <div className="flex gap-3 mt-4">
                  <button className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg font-bold">상세보기</button>
                  <button 
                    onClick={() => handleVRExperience(p.title)}
                    className="flex-1 px-4 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-bold"
                  >
                    VR 체험
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'academy' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-red-600 to-rose-600 rounded-xl p-8 text-white">
              <h2 className="text-3xl font-bold mb-4">📚 AI 아카데미</h2>
              <p className="text-lg">초보부터 전문가까지 맞춤형 AI 교육</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { level: '초급', title: '부동산 투자 기초', lessons: 12, icon: '🎓' },
                { level: '중급', title: '재개발/재건축 핵심', lessons: 18, icon: '🏗️' },
                { level: '고급', title: 'AI 정책 분석 마스터', lessons: 24, icon: '🤖' }
              ].map((course, i) => (
                <div key={i} className="bg-white rounded-xl shadow-lg p-6">
                  <div className="text-5xl mb-4">{course.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{course.title}</h3>
                  <p className="text-sm text-slate-600 mb-4">📖 {course.lessons}개 강의</p>
                  <button 
                    onClick={() => handleCourseEnroll(course.title)}
                    className="w-full px-4 py-3 bg-red-600 text-white rounded-lg font-bold"
                  >
                    수강 신청
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'about' && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold mb-6">
              코리아<span className="bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-600 bg-clip-text text-transparent font-extrabold">부동산</span>방송(주)
            </h2>
            <p className="text-lg leading-relaxed mb-4">
              <strong className="text-blue-600">AI 기술과 전문가 경험이 만난 대한민국 최초의 부동산 인텔리전스 플랫폼</strong>입니다.
            </p>
            <p className="text-slate-700 leading-relaxed">
              데이터 과학과 22년 이상의 현장 경험을 결합하여 AI 기반 리스크 최소화 및 수익 극대화 전략을 제공합니다.
            </p>
            <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border-l-4 border-blue-600">
              <p className="text-lg font-bold text-blue-900 mb-2">🌟 우리의 비전</p>
              <p className="text-slate-700">청년이 희망을 갖는 도시를 만들고, 지속가능한 부동산 투자 문화를 선도합니다</p>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-slate-900 text-slate-400 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-8">
            <div>
              <h4 className="text-white font-bold mb-3">KOREA<span className="bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-600 bg-clip-text text-transparent">부동산</span>.com</h4>
              <p className="text-sm">AI 기반 통합 부동산 전문가 플랫폼</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-3">AI 서비스</h4>
              <ul className="space-y-2 text-sm">
                <li>정책 예측</li>
                <li>포트폴리오 관리</li>
                <li>ESG 평가</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-3">고객지원</h4>
              <ul className="space-y-2 text-sm">
                <li>FAQ</li>
                <li>1:1 문의</li>
                <li>AI 챗봇</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-3">문의</h4>
              <p className="text-sm">📞 1588-XXXX<br />📧 info@korea부동산.com</p>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-8 pt-6 text-center text-sm">
            © 2025 코리아<span className="bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-600 bg-clip-text text-transparent">부동산</span>방송(주). All rights reserved.
            <br />
            <span className="text-xs text-slate-500 mt-2 inline-block">AI 기반 리스크 최소화 및 수익 극대화의 새로운 기준</span>
          </div>
        </div>
      </footer>

      <button 
        onClick={() => setShowChatbot(!showChatbot)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow-2xl hover:scale-110 transition flex items-center justify-center group z-50"
      >
        <Sparkles className="w-7 h-7" />
        <span className="absolute bottom-20 right-0 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition">
          AI 챗봇
        </span>
      </button>

      {showChatbot && (
        <div className="fixed bottom-24 right-6 w-96 bg-white rounded-2xl shadow-2xl border-2 border-blue-200 z-50">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 rounded-t-2xl flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-white" />
              <h3 className="font-bold text-white">Policy Navigator AI</h3>
            </div>
            <button onClick={() => setShowChatbot(false)} className="text-white hover:bg-white/20 rounded p-1">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-4 h-96 overflow-y-auto">
            <div className="space-y-4">
              <div className="bg-blue-50 rounded-lg p-3 border-l-4 border-blue-600">
                <p className="text-sm">👋 안녕하세요! Policy Navigator AI입니다.</p>
                <p className="text-sm mt-2">부동산 정책부터 투자 전략까지 무엇이든 물어보세요!</p>
              </div>
              <div className="space-y-2">
                {[
                  '🏠 생애최초 LTV는?',
                  '📊 DSR 규제 완화 영향은?',
                  '🔮 내년 정책 전망은?',
                  '💰 절세 방법 추천해줘'
                ].map((q, i) => (
                  <button 
                    key={i}
                    onClick={() => alert(`"${q}"에 대해 AI가 분석 중입니다...\n\n실제 서비스에서는:\n✓ 실시간 AI 응답\n✓ 맞춤형 정책 해설\n✓ 관련 자료 링크\n✓ 전문가 연결`)}
                    className="block w-full text-left px-4 py-3 bg-white border-2 border-slate-200 rounded-lg text-sm hover:border-blue-400 hover:shadow-md transition"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="p-4 border-t-2">
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="질문을 입력하세요..."
                className="flex-1 px-4 py-2 border-2 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition">
                <MessageCircle className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default KoreaRealEstate;