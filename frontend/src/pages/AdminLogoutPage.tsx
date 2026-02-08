import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLogout } from '../hooks/useAuth';
import { AdminLayout } from '../layouts/AdminLayout';

export const AdminLogoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { mutate: logout } = useLogout();

  React.useEffect(() => {
    logout(undefined, {
      onSuccess: () => {
        navigate('/admin/login');
      },
    });
  }, [logout, navigate]);

  return (
    <AdminLayout>
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p>Logging out...</p>
      </div>
    </AdminLayout>
  );
};
