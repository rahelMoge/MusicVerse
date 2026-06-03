import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store/store';
import { login, register, logout } from '../../slices/authSlice';

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, token, isAuthenticated, isLoading, error } = useSelector(
    (state: RootState) => state.auth
  );

  const isAdmin = user?.role === 'admin';

  const handleLogin = async (email: string, password: string) => {
    try {
      const result = await dispatch(login({ email, password }));
      return result.payload;
    } catch (err) {
      console.error('Login error:', err);
      throw err;
    }
  };

  const handleRegister = async (username: string, email: string, password: string) => {
    try {
      const result = await dispatch(register({ username, email, password }));
      return result.payload;
    } catch (err) {
      console.error('Register error:', err);
      throw err;
    }
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    isAdmin,
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
  };
};
