import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import logo from '../../assets/logo.svg';
import './LoginForm.css';

function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', { username, password });
  };

  return (
    <div className="login-form">
      <div className="login-form__logo">
        <img src={logo} alt="Logo" className="login-form__logo-image" />
      </div>

      <h2 className="login-form__title">Log in</h2>

      <form onSubmit={handleSubmit} className="login-form__form">
        <div className="login-form__field">
          <label htmlFor="username" className="login-form__label">
            Username
          </label>
          <input
            type="text"
            id="username"
            className="login-form__input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="login-form__field">
          <label htmlFor="password" className="login-form__label">
            Password
          </label>
          <div className="login-form__input-wrapper">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              className="login-form__input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button 
              type="button" 
              className="login-form__toggle-password"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff size={20} color="#9ca3af" /> : <Eye size={20} color="#9ca3af" />}
            </button>
          </div>
        </div>

        <button 
          type="submit" 
          className={`login-form__submit ${username && password ? 'login-form__submit--active' : ''}`}
        >
          Log in
        </button>
      </form>
    </div>
  );
}

export default LoginForm;
