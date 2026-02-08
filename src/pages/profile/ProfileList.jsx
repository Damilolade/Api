 import { useState, useEffect} from 'react'
import ProfileCard from './ProfileCard'
import { useNavigate } from 'react-router-dom';

const ProfileList = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        const apiUrl = "https://api.github.com/users";
        try {
           setLoading(true);
           const response = await fetch(apiUrl);
           const data = await response.json();
           setUsers(data);
           setLoading(false);
        } catch (error) {
            console.error("Error fetching users:", error);
           setLoading(false);
        } finally {
           setLoading(false); 
        }
    }

    useEffect(() => {
        fetchUsers();
    }, []);
    const styles = {
        grid: {
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '16px',
            padding: '46px',
        }
    }

     const navigate = useNavigate();
    const handleCardClick = (gitname) => {
        navigate(`/profile/${gitname}`);
    }
  return (
    <div>
        {loading ? (
            <p>Loading users...</p>
        ) : (
            <div style={styles.grid}>
                {users.map(user => (
                    <ProfileCard func={() => handleCardClick(user.login)} key={user.id} 
                    name={user.login} 
                    image={user.avatar_url} githubUrl={user.html_url} />
                ))}
            </div>
        )}
    </div>
  )
}

export default ProfileList