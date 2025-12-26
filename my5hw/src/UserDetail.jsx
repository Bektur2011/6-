import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(response => {
        if(!response.ok) {
          throw new Error('Ошибка загрузки');
        }
        return response.json();
      })
      .then(data => {
        setUser(data);
        setIsLoading(false);
      })
      .catch(error => {
        console.log('Произошла ошибка:', error);
        setIsLoading(false);
      });
  }, [id]);

  if (isLoading) {
    return <div>Загрузка...</div>;
  }

  if (!user) {
    return <div>Пользователь не найден</div>;
  }

  return (
    <div>
      
      
      <div style={{ fontSize: '24px' }}>
        <div>
          <span>имя:</span>
          <span>{user.name}</span>
        </div>
        
        <div>
          <span>username:</span>
          <span>{user.username}</span>
        </div>
        
        <div>
          <span>email:</span>
          <span>{user.email}</span>
        </div>
        
        <div>
          <span>телефон:</span>
          <span>{user.phone}</span>
        </div>
        
        <div>
          <span>вебсайт:</span>
          <span>
            <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer">
              {user.website}
            </a>
          </span>
        </div>
      </div>

      <div style={{ marginTop: '40px' }}>
        <Link to="/">Назад</Link>
      </div>
    </div>
  );
}

export default UserDetail;