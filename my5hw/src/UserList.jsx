import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
          throw new Error('Не удалось загрузить данные');
        }
        
        const data = await response.json();
        setUsers(data);
        setLoading(false);
      } catch (err) {
        console.error('Ошибка:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <div>Загрузка...</div>;
  }

  if (error) {
    return <div>Ошибка: {error}</div>;
  }

  return (
    <div>
      {users.length === 0 ? (
        <p>Нет пользователей</p>
      ) : (
        <ul>
          {users.map(user => (
            <li key={user.id}>
              <Link to={`/user/${user.id}`} style={{ fontSize: '32px' }}>
                {user.username}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default UserList;