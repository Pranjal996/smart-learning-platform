
const API_URL = 'http://localhost:5000/api';

const api = {
  
  async request(endpoint, options = {}) {
    const token = localStorage.getItem('token');
    
    
    const headers = {
      ...options.headers
    };

   
    if (!(options.body instanceof FormData)) {
      headers['Content-Type'] = 'application/json';
    }

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const config = {
      ...options,
      headers
    };

    try {
      const response = await fetch(`${API_URL}${endpoint}`, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  },

  get(endpoint) {
    return this.request(endpoint);
  },

  post(endpoint, body) {
    const options = { method: 'POST' };
    if (body instanceof FormData) {
      options.body = body;
    } else {
      options.body = JSON.stringify(body);
    }
    return this.request(endpoint, options);
  },

  put(endpoint, body) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(body)
    });
  },

  delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  },

 
  upload(endpoint, formData, onProgress) {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', `${API_URL}${endpoint}`);
      
      const token = localStorage.getItem('token');
      if (token) {
        xhr.setRequestHeader('Authorization', `Bearer ${token}`);
      }

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable && onProgress) {
          const percent = Math.round((event.loaded / event.total) * 100);
          onProgress(percent);
        }
      };

      xhr.onload = () => {
        let response;
        try {
          response = JSON.parse(xhr.responseText);
        } catch (e) {
          response = { message: 'Unexpected server response' };
        }

        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(response);
        } else {
          reject(new Error(response.message || 'Upload failed'));
        }
      };

      xhr.onerror = () => reject(new Error('Network error during upload'));
      xhr.send(formData);
    });
  }
};


const auth = {
  setToken(token) {
    localStorage.setItem('token', token);
  },
  
  setUser(user) {
    localStorage.setItem('user', JSON.stringify(user));
  },
  
  getToken() {
    return localStorage.getItem('token');
  },
  
  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
  
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'login.html';
  },

  isAuthenticated() {
    return !!this.getToken();
  },

  isTeacher() {
    const user = this.getUser();
    return user && user.role === 'teacher';
  },

  isStudent() {
    const user = this.getUser();
    return user && user.role === 'student';
  },

  
  requireAuth() {
    if (!this.isAuthenticated()) {
      window.location.href = 'login.html';
    }
  },

  requireTeacher() {
    this.requireAuth();
    if (!this.isTeacher()) {
      window.location.href = 'student-dashboard.html';
    }
  },

  requireStudent() {
    this.requireAuth();
    if (!this.isStudent()) {
      window.location.href = 'teacher-dashboard.html';
    }
  }
};


const ui = {
  showAlert(elementId, message, type = 'danger') {
    const alertEl = document.getElementById(elementId);
    if (alertEl) {
      alertEl.textContent = message;
      alertEl.className = `alert alert-${type}`;
      alertEl.style.display = 'block';
      setTimeout(() => {
        alertEl.style.display = 'none';
      }, 5000);
    }
  },

  updateNavbar() {
    const user = auth.getUser();
    const navLinks = document.getElementById('nav-links');
    
    if (!navLinks) return;

    if (user) {
      const dashboardLink = user.role === 'teacher' ? 'teacher-dashboard.html' : 'student-dashboard.html';
      navLinks.innerHTML = `
        <a href="courses.html" class="nav-link">Explore Courses</a>
        <a href="${dashboardLink}" class="nav-link">Dashboard</a>
        <div class="user-profile d-flex align-items-center gap-1 ml-2">
          <span class="text-primary font-weight-bold">${user.name}</span>
          <button onclick="auth.logout()" class="btn btn-outline btn-sm">Logout</button>
        </div>
      `;
    } else {
      navLinks.innerHTML = `
        <a href="courses.html" class="nav-link">Explore Courses</a>
        <a href="login.html" class="nav-link">Login</a>
        <a href="signup.html" class="btn btn-primary">Join for Free</a>
      `;
    }
  }
};
