<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import { Link, router, usePage } from '@inertiajs/vue3';
import AppShell from '../components/AppShell.vue';
import { useAuth } from '../composables/useAuth';
import { useProductApi } from '../composables/useProductApi';
import Card from 'primevue/card';
import InputText from 'primevue/inputtext';
import Select from 'primevue/select';
import Textarea from 'primevue/textarea';
import InputNumber from 'primevue/inputnumber';
import Button from 'primevue/button';
import Message from 'primevue/message';

const api = useProductApi();
const { isAuthenticated } = useAuth();
const page = usePage();

const productId = computed(() => page.props.id ?? null);
const isEdit = computed(() => Boolean(productId.value));

const form = reactive({
    name: '',
    category_id: null,
    description: '',
    price: null,
});

const categories = ref([]);
const loading = ref(false);
const error = ref('');

const validate = () => {
    if (!form.name.trim()) return 'Название обязательно.';
    if (!form.category_id) return 'Выберите категорию.';
    if (!Number(form.price) || Number(form.price) <= 0) return 'Цена должна быть больше 0.';
    return '';
};

const fetchCategories = async () => {
    const { data } = await api.getCategories();
    categories.value = data.data;
};

const fetchProduct = async () => {
    if (!isEdit.value) return;
    const { data } = await api.getProduct(productId.value);
    const product = data.data;
    form.name = product.name;
    form.category_id = product.category_id;
    form.description = product.description || '';
    form.price = Number(product.price);
};

const submit = async () => {
    const validationError = validate();
    if (validationError) {
        error.value = validationError;
        return;
    }

    loading.value = true;
    error.value = '';

    const payload = {
        name: form.name,
        category_id: form.category_id,
        description: form.description,
        price: form.price,
    };

    try {
        if (isEdit.value) {
            await api.updateProduct(productId.value, payload);
        } else {
            await api.createProduct(payload);
        }
        router.visit('/admin/products');
    } catch (e) {
        error.value = 'Ошибка сохранения товара.';
    } finally {
        loading.value = false;
    }
};

onMounted(async () => {
    if (!isAuthenticated.value) {
        router.visit('/login');
        return;
    }

    await fetchCategories();
    await fetchProduct();
});
</script>

<template>
    <AppShell>
        <Card class="mx-auto max-w-2xl">
            <template #title>
                {{ isEdit ? 'Редактирование товара' : 'Создание товара' }}
            </template>
            <template #content>

            <Message v-if="error" severity="error" class="mb-3">{{ error }}</Message>

            <form class="space-y-4" @submit.prevent="submit">
                <div>
                    <label class="mb-1 block text-sm font-medium">Название</label>
                    <InputText v-model="form.name" required class="w-full" />
                </div>
                <div>
                    <label class="mb-1 block text-sm font-medium">Категория</label>
                    <Select
                        v-model="form.category_id"
                        :options="categories"
                        option-label="name"
                        option-value="id"
                        placeholder="Выберите категорию"
                        class="w-full"
                    />
                </div>
                <div>
                    <label class="mb-1 block text-sm font-medium">Описание</label>
                    <Textarea v-model="form.description" rows="4" auto-resize class="w-full" />
                </div>
                <div>
                    <label class="mb-1 block text-sm font-medium">Цена</label>
                    <InputNumber
                        v-model="form.price"
                        mode="currency"
                        currency="RUB"
                        locale="ru-RU"
                        :min="0.01"
                        :min-fraction-digits="2"
                        class="w-full"
                        input-class="w-full"
                    />
                </div>
                <div class="flex gap-2">
                    <Button type="submit" :loading="loading" label="Сохранить" icon="pi pi-check" />
                    <Link href="/admin/products">
                        <Button type="button" label="Отмена" severity="secondary" outlined />
                    </Link>
                </div>
            </form>
            </template>
        </Card>
    </AppShell>
</template>
