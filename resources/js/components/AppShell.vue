<script setup>
import { computed } from 'vue';
import { Link, router } from '@inertiajs/vue3';
import { useAuth } from '../composables/useAuth';
import Button from 'primevue/button';

const { isAuthenticated, clearAuth } = useAuth();

const showAdminMenu = computed(() => isAuthenticated.value);

const logout = () => {
    clearAuth();
    router.visit('/');
};
</script>

<template>
    <div class="min-h-screen bg-slate-100">
        <header class="border-b border-slate-200 bg-white/95 backdrop-blur">
            <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                <Link href="/" class="text-lg font-semibold text-slate-800">Product Catalog</Link>
                <nav class="flex items-center gap-2">
                    <Link href="/">
                        <Button label="Каталог" text />
                    </Link>
                    <template v-if="showAdminMenu">
                        <Link href="/admin/products">
                            <Button label="Управление товарами" text />
                        </Link>
                        <Button label="Выйти" severity="contrast" icon="pi pi-sign-out" @click="logout" />
                    </template>
                    <Link v-else href="/login">
                        <Button label="Войти" icon="pi pi-sign-in" />
                    </Link>
                </nav>
            </div>
        </header>
        <main class="mx-auto max-w-6xl px-4 py-6">
            <slot />
        </main>
    </div>
</template>
