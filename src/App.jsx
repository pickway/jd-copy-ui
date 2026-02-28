import React, { useState } from 'react';
import './App.css';

function App() {
  const [searchValue, setSearchValue] = useState('');
  const [cartCount] = useState(3);

  // 静态数据 - 左侧分类
  const categories = [
    { id: 1, name: '冰洗', icon: '🧊', subCategories: ['冰箱', '洗衣机', '冷柜'] },
    { id: 2, name: '空调', icon: '❄️', subCategories: ['挂机', '中央空调', '柜机'] },
    { id: 3, name: '电视', icon: '📺', subCategories: ['智能电视', 'OLED', '激光电视'] },
    { id: 4, name: '厨卫大电', icon: '🍳', subCategories: ['油烟机', '燃气灶', '消毒柜'] },
    { id: 5, name: '电脑整机', icon: '💻', subCategories: ['笔记本', '台式机', '一体机'] },
    { id: 6, name: '办公', icon: '📝', subCategories: ['打印机', '投影仪', '办公家具'] },
    { id: 7, name: '手机', icon: '📱', subCategories: ['华为', '小米', 'OPPO', 'VIVO'] },
    { id: 8, name: '运营商', icon: '📶', subCategories: ['中国联通', '中国移动', '中国电信'] },
    { id: 9, name: '数码', icon: '🎮', subCategories: ['相机', '无人机', '智能穿戴'] },
    { id: 10, name: '个护健康', icon: '💊', subCategories: ['美妆', '护肤品', '健康食品'] },
    { id: 11, name: '京东生鲜', icon: '🥬', subCategories: ['水果', '蔬菜', '海鲜'] },
    { id: 12, name: '食品饮料', icon: '🍺', subCategories: ['零食', '饮料', '酒类'] },
    { id: 13, name: '母婴', icon: '👶', subCategories: ['奶粉', '尿裤', '玩具'] },
    { id: 14, name: '家居', icon: '🏠', subCategories: ['家具', '家纺', '灯具'] },
    { id: 15, name: '运动户外', icon: '⚽', subCategories: ['运动鞋', '运动服', '户外装备'] },
    { id: 16, name: '图书文具', icon: '📚', subCategories: ['图书', '文具', '电子书'] },
    { id: 17, name: '京东国际', icon: '🌍', subCategories: ['进口食品', '美妆护肤', '母婴用品'] },
  ];

  // 静态数据 - 快捷入口
  const shortcuts = [
    { name: '商品收藏', icon: '⭐', link: '#' },
    { name: '店铺关注', icon: '🏪', link: '#' },
    { name: '我的京东', icon: '👤', link: '#' },
    { name: '京东会员', icon: '💎', link: '#' },
    { name: '我的订单', icon: '📋', link: '#' },
  { name: '我的资产', icon: '💰', link: '#' },
    { name: '首页', icon: '🏠', link: '#' },
    { name: '购物车免运', icon: '🚚', link: '#' },
  ];

  // 静态数据 - 首页轮播图
  const banners = [
    { id: 1, image: 'https://m.360buyimg.com/babel/jfs/t20280325/274965/21/10397/46026/67e3802fF58536807/85fed84299cb141d.png', title: '新人专享', desc: '领100元新人红包' },
    { id: 2, image: 'https://m.360buyimg.com/babel/jfs/t20280325/276679/17/10241/21598/67e38051F3bbce493/990f877f50158fe.png', title: '爆款推荐', desc: '限时特价' },
    { id: 3, image: 'https://m.360buyimg.com/babel/jfs/t20280325/281281/13/10224/112613/67e38092F2d1ec3db/93685cc650ff4ab4.png', title: '品质生活', desc: '好物推荐' },
    { id: 4, image: 'https://m.360buyimg.com/babel/jfs/t20280325/277327/15/10325/32034/67e3810aF6b2d11bf/92731dbddba.png', title: '数码狂欢', desc: '数码产品' },
    { id: 5, image: 'https://m.360buyimg.com/babel/jfs/t20280325/262207/12/9847/173118/6708d88dFdb7d3746/9994ebd88c526373.png', title: '美妆好物', desc: '大牌特价' },
  ];

  // 静态数据 - 推荐商品
  const products = [
    { id: 1, name: 'iPhone 15 Pro Max 256GB 泰坦色', price: '9299', originalPrice: '9999', image: 'https://m.360buyimg.com/babel/jfs/t1/6851/13/21644/93283/61f50444Eebe6975f/03dee49c7825b83d.png', tag: '直降', comment: '3.2万+评价', shop: '京东自营' },
    { id: 2, name: '小米14 Ultra �驼白 16GB+512GB', price: '4599', originalPrice: '4999', image: 'https://img10.360buyimg.com/jfs/t1/158479/31/47913/8842/66cecde5Fb4ab8613/931a837d74ace63e.png', tag: '秒杀', comment: '5000+评价', shop: '小米官方旗舰店' },
    { id: 3, name: '海尔 525升 双开门冰箱', price: '2999', originalPrice: '3499', image: 'https://img13.360buyimg.com/imagetools/jfs/t1/234786/29/25832/7172/66cc2352F183e6d2e/f96b1f420b0309af.png', tag: '特价', comment: '1万+评价', shop: '海尔官方旗舰店' },
    { id: 4, name: 'Nike Air Force 1 气泡鞋', price: '899', originalPrice: '999', image: 'https://img11.360buyimg.com/imagetools/jfs/t1/3045/1/25061/4916/66cc2352Fd1520cfc/07606706723455b1.png', tag: '新品', comment: '2000+评价', shop: '耐克官方旗舰店' },
    { id: 5, name: 'Sony WH-1000XM4 65英寸', price: '3499', originalPrice: '4299', image: 'https://m.360buyimg.com/babel/jfs/t1/120972/34/22737/59798/61ff9962E196a5844/c1b0bcc5845ad614.jpg', tag: '热卖', comment: '5000+评价', shop: '索尼官方旗舰店' },
    { id: 6, name: 'SK-II 极光 1TB NVMe M.2', price: '4999', originalPrice: '5299', image: 'https://img14.360buyimg.com/imagetools/jfs/t1/26577/33/22983/2322/66cc2351F2ef728a4/c0dcf30b31a65169.png', tag: '爆款', comment: '10万+评价', shop: '京东自营' },
    { id: 7, name: '戴森V15 灵光鼠标 无线', price: '149', originalPrice: '249', image: 'https://img12.360buyimg.com/imagetools/jfs/t1/5590/18/22998/4490/66cc2352Fc05f25b6/f2677cf1a21ef0d4.png', tag: '直降', comment: '50万+评价', shop: '京东官方旗舰店' },
    { id: 8, name: '格力 1.5匹 变频空调', price: '2199', originalPrice: '2599', image: 'https://m.360buyimg.com/babel/jfs/t1/87414/17/21797/50526/62010949E99c1a828/71dc7e61d06f9a36.jpg', tag: '热卖', comment: '8万+评价', shop: '格力官方旗舰店' },
  ];

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchValue.trim()) {
      console.log('搜索:', searchValue);
      alert(`搜索: ${searchValue}`);
    }
  };

  const [activeBanner, setActiveBanner] = useState(0);
  const [activeCategory, setActiveCategory] = useState(0);

  // 自动轮播
  React.useEffect(() => {
    const timer = setInterval(() => {
      setActiveBanner((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="app">
      {/* 顶部通栏 */}
      <header className="top-bar">
        <div className="container">
          <div className="location">
            <span>北京</span>
            <span className="divider">|</span>
            <a href="#">请选择...</a>
          </div>
          <div className="right-nav">
            <a href="#">你好，请登录</a>
            <a href="#">免费注册</a>
            <a href="#">我的订单</a>
            <a href="#">我的京东</a>
            <a href="#">京东会员</a>
            <a href="#">企业采购</a>
            <a href="#">客户服务</a>
            <a href="#">网站导航</a>
            <a href="#">手机京东</a>
          </div>
        </div>
      </header>

      {/* 主头部 */}
      <div className="main-header">
        <div className="container">
          <div className="logo">
            <img src="https://storage.360buyimg.com/retail-mall/mall-common-component/favicon.ico" alt="京东" />
            <h1>京东</h1>
            <span className="slogan">多快好省</span>
          </div>
          <div className="search">
            <input
              type="text"
              placeholder="搜索商品、品牌、店铺"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyDown={handleSearch}
            />
            <button onClick={() => handleSearch({ key: 'Enter' })}>🔍 搜索</button>
          </div>
          <div className="header-right">
            <div className="shortcuts">
              {shortcuts.map((item, index) => (
                <a key={index} href={item.link} title={item.name}>
                  <span>{item.icon}</span>
                  <span>{item.name}</span>
                </a>
              ))}
            </div>
            <div className="cart">
              <span>🛒</span>
              <span>我的购物车</span>
              <span className="count">{cartCount}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 导航条 */}
      <nav className="nav-bar">
        <div className="container">
          <a href="#" className="active">秒杀频道</a>
          <a href="#">优惠券</a>
          <a href="#">PLUS会员</a>
          <a href="#">品牌闪购</a>
          <a href="#">拍卖</a>
          <a href="#">京东家电</a>
          <a href="#">京东超市</a>
          <a href="#">京东生鲜</a>
          <a href="#">京东国际</a>
          <a href="#">京东五金</a>
        </div>
      </nav>

      {/* 主体内容 */}
      <main className="main-content">
        <div className="container">
          {/* 左侧分类 */}
          <aside className="category-sidebar">
            {categories.map((cat, index) => (
              <div
                key={cat.id}
                className={`category-item ${activeCategory === index ? 'active' : ''}`}
                onMouseEnter={() => setActiveCategory(index)}
                onMouseLeave={() => setActiveCategory(-1)}
              >
                <div className="category-icon">{cat.icon}</div>
                <div className="category-content">
                  <div className="category-name">{cat.name}</div>
                  <div className="category-sub">
                    {cat.subCategories.join(' / ')}
                  </div>
                </div>
                <div className="category-arrow">›</div>
              </div>
            ))}
          </aside>

          {/* 右侧内容 */}
          <div className="content">
            {/* 轮播图 */}
            <div className="banner-section">
              <div className="banner">
                <img src={banners[activeBanner].image} alt={banners[activeBanner].title} />
                <div className="banner-info">
                  <h3>{banners[activeBanner].title}</h3>
                  <p>{banners[activeBanner].desc}</p>
                </div>
              </div>
              <div className="banner-dots">
                {banners.map((_, index) => (
                  <span
                    key={index}
                    className={`dot ${index === activeBanner ? 'active' : ''}`}
                    onClick={() => setActiveBanner(index)}
                  ></span>
                ))}
              </div>
            </div>

            {/* 今日推荐 */}
            <section className="section">
              <div className="section-title">
                <h2>🔥 今日推荐</h2>
                <a href="#">查看更多 ›</a>
              </div>
              <div className="product-grid">
                {products.map(product => (
                  <div key={product.id} className="product-card">
                    <div className="product-image">
                      <img src={product.image} alt={product.name} />
                      {product.tag && <span className="tag">{product.tag}</span>}
                    </div>
                    <div className="product-info">
                      <h3 className="product-name" title={product.name}>{product.name}</h3>
                      <div className="product-price">
                        {product.originalPrice && (
                          <span className="original-price">¥{product.originalPrice}</span>
                        )}
                        <span className="price">¥{product.price}</span>
                      </div>
                      <div className="product-meta">
                        <span className="comment">{product.comment}</span>
                        <span className="shop">{product.shop}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 为你精选 */}
            <section className="section">
              <div className="section-title">
                <h2>💡 为你精选</h2>
                <a href="#">查看更多 ›</a>
              </div>
              <div className="product-grid">
                {products.slice(0, 4).map(product => (
                  <div key={`featured-${product.id}`} className="product-card">
                    <div className="product-image">
                      <img src={product.image} alt={product.name} />
                    </div>
                    <div className="product-info">
                      <h3 className="product-name" title={product.name}>{product.name}</h3>
                      <div className="product-price">
                        <span className="price">¥{product.price}</span>
                      </div>
                      <div className="product-meta">
                        <span className="comment">{product.comment}</span>
                        <span className="shop">{product.shop}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 更多好物 */}
            <section className="section">
              <div className="section-title">
                <h2>⭐ 更多好物</h2>
                <a href="#">查看更多 ›</a>
              </div>
              <div className="product-grid">
                {products.slice(4).map(product => (
                  <div key={`more-${product.id}`} className="product-card">
                    <div className="product-image">
                      <img src={product.image} alt={product.name} />
                      {product.tag && <span className="tag">{product.tag}</span>}
                    </div>
                    <div className="product-info">
                      <h3 className="product-name" title={product.name}>{product.name}</h3>
                      <div className="product-price">
                        {product.originalPrice && (
                          <span className="original-price">¥{product.originalPrice}</span>
                        )}
                        <span className="price">¥{product.price}</span>
                      </div>
                      <div className="product-meta">
                        <span className="comment">{product.comment}</span>
                        <span className="shop">{product.shop}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* 页脚 */}
      <footer className="footer">
        <div className="container">
          <div className="footer-links">
            <a href="#">关于我们</a>
            <a href="#">联系我们</a>
            <a href="#">联系客服</a>
            <a href="#">合作招商</a>
            <a href="#">商家帮助</a>
            <a href="#">营销中心</a>
            <a href="#">手机京东</a>
            <a href="#">友情链接</a>
            <a href="#">销售联盟</a>
            <a href="#">京东社区</a>
            <a href="#">风险监测</a>
          </div>
          <div className="copyright">
            <p>Copyright © 2004-2026  京东JD.COM 版权所有</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
