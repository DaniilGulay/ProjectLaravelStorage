import { computed, ref } from 'vue';

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

const token = ref(localStorage.getItem(TOKEN_KEY));
const user = ref(JSON.parse(localStorage.getItem(USER_KEY) || 'null'));

export function useAuth() {
    const isAuthenticated = computed(() => Boolean(token.value));

    const setAuth = (nextToken, nextUser) => {
        token.value = nextToken;
        user.value = nextUser;
        localStorage.setItem(TOKEN_KEY, nextToken);
        localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    };

    const clearAuth = () => {
        token.value = null;
        user.value = null;
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
    };

    return {
        token,
        user,
        isAuthenticated,
        setAuth,
        clearAuth,
    };
}
