<script setup>
import { onMounted, ref } from 'vue';
import { Link, router } from '@inertiajs/vue3';
import AppShell from '../components/AppShell.vue';
import { useAuth } from '../composables/useAuth';
import { useProductApi } from '../composables/useProductApi';
import Button from 'primevue/button';
import Message from 'primevue/message';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import Paginator from 'primevue/paginator';

const api = useProductApi();
const { isAuthenticated } = useAuth();

const items = ref([]);
const page = ref(1);
const pagination = ref({});
const error = ref('');

const fetchProducts = async () => {
    try {
        const { data } = await api.getProducts({ page: page.value });
        items.value = data.data;
        pagination.value = data.meta;
    } catch (e) {
        error.value = 'Не удалось загрузить товары.';
    }
};

const removeProduct = async (id) => {
    if (!confirm('Удалить товар?')) {
        return;
    }

    try {
        await api.deleteProduct(id);
        await fetchProducts();
    } catch (e) {
        error.value = 'Не удалось удалить товар.';
    }
};

const goToPage = async (next) => {
    page.value = next;
    await fetchProducts();
};

onMounted(async () => {
    if (!isAuthenticated.value) {
        router.visit('/login');
        return;
    }

    await fetchProducts();
});
</script>

<template>
    <AppShell>
        <div class="mb-4 flex items-center justify-between">
            <h1 class="text-2xl font-semibold">Управление товарами</h1>
            <Link href="/admin/products/create">
                <Button label="Добавить товар" icon="pi pi-plus" />
            </Link>
        </div>

        <Message v-if="error" severity="error" class="mb-3">{{ error }}</Message>

        <DataTable :value="items" striped-rows paginator-template="">
            <Column field="name" header="Название" />
            <Column header="Категория">
                <template #body="{ data }">{{ data.category?.name }}</template>
            </Column>
            <Column header="Цена">
                <template #body="{ data }">{{ Number(data.price).toFixed(2) }} ₽</template>
            </Column>
            <Column header="Действия" style="width: 240px;">
                <template #body="{ data }">
                    <div class="flex gap-2">
                        <Link :href="`/admin/products/${data.id}/edit`">
                            <Button label="Редактировать" icon="pi pi-pencil" size="small" severity="secondary" />
                        </Link>
                        <Button label="Удалить" icon="pi pi-trash" size="small" severity="danger" @click="removeProduct(data.id)" />
                    </div>
                </template>
            </Column>
        </DataTable>

        <Paginator
            v-if="pagination.last_page"
            class="mt-4"
            :rows="pagination.per_page || 10"
            :total-records="pagination.total || 0"
            :first="((pagination.current_page || 1) - 1) * (pagination.per_page || 10)"
            @page="goToPage($event.page + 1)"
        />
    </AppShell>
</template>
