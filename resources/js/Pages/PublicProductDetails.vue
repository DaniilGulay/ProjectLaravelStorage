<script setup>
import { onMounted, ref } from 'vue';
import { Link, usePage } from '@inertiajs/vue3';
import AppShell from '../components/AppShell.vue';
import { useProductApi } from '../composables/useProductApi';
import Card from 'primevue/card';
import Message from 'primevue/message';
import ProgressSpinner from 'primevue/progressspinner';

const page = usePage();
const api = useProductApi();

const product = ref(null);
const loading = ref(false);
const error = ref('');

const fetchProduct = async () => {
    loading.value = true;
    error.value = '';

    try {
        const { data } = await api.getProduct(page.props.id);
        product.value = data.data;
    } catch (e) {
        error.value = 'Товар не найден.';
    } finally {
        loading.value = false;
    }
};

onMounted(fetchProduct);
</script>

<template>
    <AppShell>
        <Link href="/" class="mb-4 inline-block text-sm text-blue-600">← Назад к каталогу</Link>
        <div v-if="loading" class="py-8 text-center">
            <ProgressSpinner style="width: 48px; height: 48px" />
        </div>
        <Message v-if="error" severity="error">{{ error }}</Message>

        <Card v-if="product">
            <template #title>{{ product.name }}</template>
            <template #subtitle>Категория: {{ product.category?.name }}</template>
            <template #content>
                <p class="whitespace-pre-wrap text-slate-700">{{ product.description }}</p>
                <p class="mt-4 text-2xl font-semibold">{{ Number(product.price).toFixed(2) }} ₽</p>
            </template>
        </Card>
    </AppShell>
</template>
