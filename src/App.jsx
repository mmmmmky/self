import myLikeList from './likelist';
import './App.css';
import avatarImg from './avatar.jpg'; 

function App() {
  return (
    <div className="container">
      
      <div className="header-card">
        <div className="avatar-box">
           <img 
             src={avatarImg} 
             alt="Avatar" 
             className="avatar-img"
           />
        </div>
        <div className="info-box">
          <h1 className="name">mkying 的主页</h1>
          <p className="intro">前端开发初学者 | 热爱生活 | 学习ing</p>
          <div className="tags">
            <span className="tag">#web</span>
            <span className="tag">#Python</span>
          </div>
        </div>
      </div>

      <h2 className="section-title">我的兴趣清单</h2>
      
      <div className="likes-grid">
        {myLikeList.map((item) => (
          <div key={item.id} className="like-card">
            <div className="card-icon">{item.icon}</div>
            <div className="card-content">
              <h3 className="card-title">{item.title}</h3>
              <p className="card-desc">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;