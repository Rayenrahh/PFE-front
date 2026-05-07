// src/hooks/useAuth.ts
import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
// تغيير authStore إلى useAuthStore
import { useAuthStore } from '@/stores/authStore'; 

export const useAuth = () => {
  // استخدام التسمية الصحيحة هنا أيضاً
  const state = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (state.isAuthenticated === false && !state.isLoading) {
      const token = localStorage.getItem('accessToken');
      if (token) {
        state.fetchMe();
      }
    }
  }, [state, state.isAuthenticated, state.isLoading]);

  return state;
};

export const useRequireAuth = (requiredRoles?: string[]) => {
  // استخدام التسمية الصحيحة هنا أيضاً
  const { user, isAuthenticated, isLoading } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      navigate('/login', { state: { from: location }, replace: true });
      return;
    }

    if (requiredRoles && user && !requiredRoles.includes(user.role)) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, user, requiredRoles, navigate, isLoading, location]);

  return { user, isAuthenticated, isLoading };
};