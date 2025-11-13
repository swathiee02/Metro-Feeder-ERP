import LoginForm from '../LoginForm/LoginForm';
import loginFrame from '../../assets/login frame.svg';
import './LoginPage.css';

function LoginPage() {
  return (
    <div className="login-page">
      <div className="login-page__left">
        <div className="login-page__branding">
          <img src={loginFrame} alt="Metro Connect" className="login-page__branding-image" />
        </div>
      </div>

      <div className="login-page__right">
        <LoginForm />
      </div>
    </div>
  );
}

export default LoginPage;
