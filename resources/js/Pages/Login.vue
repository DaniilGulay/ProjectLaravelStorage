<script setup>
import { reactive, ref } from 'vue';
import { router } from '@inertiajs/vue3';
import AppShell from '../components/AppShell.vue';
import { useProductApi } from '../composables/useProductApi';
import { useAuth } from '../composables/useAuth';
import Card from 'primevue/card';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Button from 'primevue/button';
import Message from 'primevue/message';

const api = useProductApi();
const { setAuth } = useAuth();

const form = reactive({
    email: '',
    password: '',
});

const loading = ref(false);
const error = ref('');

const submit = async () => {
    loading.value = true;
    error.value = '';

    try {
        const { data } = await api.login(form);
        setAuth(data.token, data.user);
        router.visit('/admin/products');
    } catch (e) {
        error.value = 'Неверный логин или пароль.';
    } finally {
        loading.value = false;
    }
};
</script>

<template>
    <AppShell>
        <Card class="mx-auto max-w-md">
            <template #title>Вход в админ-панель</template>
            <template #content>
            <Message v-if="error" severity="error" class="mb-3">{{ error }}</Message>
            <form class="space-y-4" @submit.prevent="submit">
                <div>
                    <label class="mb-1 block text-sm font-medium">Email</label>
                    <InputText v-model="form.email" type="email" required class="w-full" />
                </div>
                <div>
                    <label class="mb-1 block text-sm font-medium">Пароль</label>
                    <Password v-model="form.password" required :feedback="false" toggle-mask class="w-full" input-class="w-full" />
                </div>
                <Button type="submit" :loading="loading" label="Войти" icon="pi pi-sign-in" class="w-full" />
            </form>
            </template>
        </Card>
    </AppShell>
</template>
