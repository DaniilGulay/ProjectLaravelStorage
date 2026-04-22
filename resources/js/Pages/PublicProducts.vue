<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import { Link } from '@inertiajs/vue3';
import AppShell from '../components/AppShell.vue';
import { useProductApi } from '../composables/useProductApi';
import Card from 'primevue/card';
import Select from 'primevue/select';
import Message from 'primevue/message';
import ProgressSpinner from 'primevue/progressspinner';
import Paginator from 'primevue/paginator';

const api = useProductApi();

const items = ref([]);
const categories = ref([]);
const selectedCategory = ref('');
const page = ref(1);
const pagination = ref({});
const loading = ref(false);
const error = ref('');

const fetchProducts = async () => {
    loading.value = true;
    error.value = '';

    try {
        const { data } = await api.getProducts({
            page: page.value,
            category_id: selectedCategory.value || undefined,
        });
        items.value = data.data;
        pagination.value = data.meta;
    } catch (e) {
        error.value = 'Не удалось загрузить товары.';
    } finally {
        loading.value = false;
    }
};

const fetchCategories = async () => {
    const { data } = await api.getCategories();
    categories.value = data.data;
};

const totalRecords = computed(() => pagination.value.total ?? 0);
const rows = computed(() => pagination.value.per_page ?? 10);
const first = computed(() => ((pagination.value.current_page ?? 1) - 1) * rows.value);
const onPageChange = (event) => {
    page.value = event.page + 1;
};

watch(selectedCategory, () => {
    page.value = 1;
    fetchProducts();
});

watch(page, fetchProducts);

onMounted(async () => {
    await fetchCategories();
    await fetchProducts();
});
</script>

<template>
    <AppShell>
        <div class="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h1 class="text-2xl font-semibold">Каталог товаров</h1>
            <Select
                v-model="selectedCategory"
                :options="[{ id: '', name: 'Все категории' }, ...categories]"
                option-label="name"
                option-value="id"
                placeholder="Фильтр по категории"
                class="w-full sm:w-72"
            />
        </div>

        <Message v-if="error" severity="error" class="mb-4">{{ error }}</Message>
        <div v-if="loading" class="py-8 text-center">
            <ProgressSpinner style="width: 48px; height: 48px" />
        </div>

        <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3" v-if="!loading">
            <Card v-for="product in items" :key="product.id">
                <template #title>{{ product.name }}</template>
                <template #subtitle>{{ product.category?.name }}</template>
                <template #content>
                    <p class="line-clamp-3 text-sm text-slate-600">{{ product.description }}</p>
                    <p class="mt-3 text-lg font-semibold">{{ Number(product.price).toFixed(2) }} ₽</p>
                </template>
                <template #footer>
                    <Link :href="`/product/${product.id}`" class="text-sm text-blue-600">
                        Подробнее
                    </Link>
                </template>
            </Card>
        </div>

        <Paginator
            v-if="pagination.last_page"
            :rows="rows"
            :total-records="totalRecords"
            :first="first"
            class="mt-6"
            @page="onPageChange"
        />
    </AppShell>
</template>
