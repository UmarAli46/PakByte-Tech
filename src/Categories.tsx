import React from 'react';
import { useNavigate } from 'react-router-dom';

// 1. Define the structure for a Category object
interface Category {
  id: number;
  name: string;
  img: string;
  size: "large" | "small" | "medium";
}

const Categories: React.FC = () => {
  const navigate = useNavigate();

  // 2. Your managed data array
  const categories: Category[] = [
    { 
      id: 1, 
      name: "Computing Devices", 
      img: "https://i.pinimg.com/1200x/55/7c/3e/557c3e73b9d4d9695ea7c4065c68512b.jpg", 
      size: "large" 
    },
    { 
      id: 2, 
      name: "Accessories", 
      img: "https://media.istockphoto.com/id/635790376/photo/computer-peripherals-laptop-accessories-composition-on-stone.jpg?s=612x612&w=0&k=20&c=EIu4Pmadacbq6Kk2iSezHUZFiCeLEGP5BhYjajTCSBU=", 
      size: "small" 
    },
    { 
      id: 3, 
      name: "Audio Devices", 
      img: "https://www.nearstream.us/nearstream-website/strapi/NS_blog_banner_1_9_fee9b963cc/NS-blog-banner-1_9_.png", 
      size: "small" 
    },
    { 
      id: 4, 
      name: "Component & Hardware", 
      img: "https://www.shutterstock.com/image-photo/data-storage-devices-connected-laptop-260nw-2337615195.jpg", 
      size: "medium" 
    },
  ];

  // 3. Navigation handler that formats the name into a URL slug
  const handleCategoryClick = (categoryName: string) => {
    // Converts "Computing Devices" -> "computing-devices"
    const slug = categoryName
      .toLowerCase()
      .replace(/ & /g, '-')
      .replace(/\s+/g, '-');
    
    navigate(`/Product/${slug}`);
  };

  return (
    <section className="gallery-section" style={{ padding: '60px 5%' }}>
      <div className="gallery-title" style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '2.5rem', color: '#333' }}>Explore Our Collections</h2>
        <div className="underline" style={{ width: '80px', height: '4px', background: '#49B725', margin: '10px auto' }}></div>
      </div>
      
      <div className="gallery-grid" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: '20px' 
      }}>
        {categories.map((cat) => (
          <div 
            key={cat.id} 
            className={`gallery-item ${cat.size}`}
            onClick={() => handleCategoryClick(cat.name)}
            style={{ 
              position: 'relative', 
              overflow: 'hidden', 
              borderRadius: '12px', 
              cursor: 'pointer',
              height: cat.size === 'large' ? '450px' : '215px' 
            }}
          >
            <div className="image-wrapper" style={{ width: '100%', height: '100%' }}>
              <img 
                src={cat.img} 
                alt={cat.name} 
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
              />
              <div className="overlay" style={{ 
                position: 'absolute', 
                inset: 0, 
                background: 'rgba(0,0,0,0.4)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'white'
              }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{cat.name}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;