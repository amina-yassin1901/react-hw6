import styles from "./styles.module.css";
import { useState, useEffect } from "react";
import axios from "axios";

function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  async function fetchUser() {
    try {
      setLoading(true);
      const response = await axios.get(
        "https://randomuser.me/api/0.8/?results=1",
      );
      setUser(response.data.results[0].user);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUser();
  }, []);

  if (loading || !user) {
    return <h1>Loading...</h1>;
  }

  return (
    <div className={styles.user}>
      <img className={styles.img} src={user.picture.medium} alt="avatar" />
      <h2 className={styles.name}>
        {user.name.first} {user.name.last}
      </h2>
      <p className={styles.text}>Email: {user.email}</p>
      <p className={styles.text}>Phone: {user.phone}</p>
      <button className={styles.btn} onClick={fetchUser}>
        Load new User
      </button>
    </div>
  );
}

export default UserProfile;
