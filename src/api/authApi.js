const DEMO_USERNAME = '230408941@st.biruni.edu.tr';

export function login(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username.trim() === DEMO_USERNAME && password === 'demo123456') {
        resolve({ username: DEMO_USERNAME });
      } else {
        reject(new Error('Invalid credentials'));
      }
    }, 500);
  });
}

