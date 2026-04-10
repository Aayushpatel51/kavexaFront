// nextjs/lib/services/auth.service.ts

export type LoginRequest = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  email: string;
  password: string;
  fname: string;
  lname: string;
};

export type forgotPasswordRequest = {
  email: string;
};

export type LoginResponse = {
  success: boolean;
  user: {
    id: number;
    email: string;
    fname: string;
    lname: string;
  };
};

export type RegisterResponse = {
  success: boolean;
};

export const AuthService = {
  login: (data: LoginRequest): Promise<LoginResponse> =>
    fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      credentials: 'include',
    }).then(async (r) => {
      const payload = await r.json().catch(() => ({}));      
      if (!r.ok) {
        const message =
          typeof payload?.message === 'string' && payload.message
            ? payload.message
            : 'Login failed';
        throw new Error('Login failed');
      }
      return payload as LoginResponse;
    }),
    
  register: (data: RegisterRequest): Promise<RegisterResponse> =>
    fetch('/api/proxy/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      credentials: 'include',
    }).then(async (r) => {
      const payload = await r.json().catch(() => ({}));
      if (!r.ok) {
        const message =
          typeof payload?.message === 'string' && payload.message
            ? payload.message
            : 'Registration failed';
        throw new Error('Registration failed');
      }
      return payload as RegisterResponse;
    }),

  forgotPassword: (data: forgotPasswordRequest): Promise<{ success: boolean }> =>
    fetch('/api/proxy/auth/forget-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      credentials: 'include',
    }).then(async (r) => {
      const payload = await r.json().catch(() => ({}));
      if (!r.ok) {
        const message =
          typeof payload?.message === 'string' && payload.message
            ? payload.message
            : 'Request failed';
        throw new Error(message);
      }
      return payload as { success: boolean };
    }),

};

