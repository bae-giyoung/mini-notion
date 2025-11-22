import { supabase } from "@/lib/supabase";
import type { User } from "@supabase/supabase-js";

export type AuthUser = User | null;

export type AuthStatus = 'unknown' | 'loading' | 'authenticated' | 'unauthenticated';

export interface AuthResult<T = unknown> {
    data?: T;
    error?: string;
}

// 이메일 회원 가입
export async function signUpWithEmail(
    email: string,
    password: string
) : Promise<AuthResult> {
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
    });

    if (error) {
        return { error: error.message }
    }
    console.log('signup data: ', data); // 확인 후 지우기
    return { data };
}

// 이메일 로그인
export async function signInWithEmail(
    email: string,
    password: string
): Promise<AuthResult> {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error || !data.user) {
        return { error: error?.message || '로그인에 실패했습니다.' };
    }
    console.log('signin data: ', data); // 확인 후 지우기
    return { data: { user: data.user } }; // 이 구조로
}

// 현재 사용자 가져오기
export async function getCurrentUser(): Promise<AuthResult<AuthUser>> {
    const { data, error } = await supabase.auth.getUser();

    if (error || !data.user) {
        return { error: error?.message || '인증되지 않은 상태입니다.' };
    }
    console.log('현재 사용자 data: ', data); // 확인 후 지우기
    return { data: data.user };
}

// 로그아웃
export async function signOut(): Promise<AuthResult> {
    const { error } = await supabase.auth.signOut();

    if (error) {
        return { error: error.message };
    }

    return { data: true };
}