'use client';
import { create } from "zustand";
import {
    AuthStatus,
    AuthUser,
    signInWithEmail,
    signOut,
    getCurrentUser
} from '@/lib/api/auth';

// 타입 선언
interface AuthState {
    status: AuthStatus;
    user: AuthUser;
    error: string | null;
    initSession: () => Promise<void>;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
}

// Zustand Store: Zustand 사용법 공부하면서
export const useAuthStore = create<AuthState>(
    (set) => ({
        status: 'unknown',
        user: null,
        error: null,

        // 앱 시작 시 or 페이지 진입 시 세션 확인
        initSession: () => {},
        login: () => {},
        logout: () => {},
    })
);