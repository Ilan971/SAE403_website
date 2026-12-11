<template>
  <div class="space-y-7 relative max-w-7xl mx-auto">
    <!-- Header -->
    <div class="pb-6 border-b-[1.5px] border-[#141414] flex flex-wrap items-end justify-between gap-4">
      <div>
        <span class="neo-badge bg-[#FFE5DC] text-[#9B2226] mb-2">MES PROJETS</span>
        <h2 class="font-display text-3xl sm:text-4xl font-extrabold text-[#141414] tracking-tight">{{ pageTitle }}</h2>
      </div>
      <div class="flex flex-wrap items-center gap-2.5">
        <button
          v-if="searchTerm"
          @click="clearSearch"
          class="neo-badge bg-[#FFF5CF] text-[#141414] hover:bg-[#F4C430] cursor-pointer"
          title="Effacer la recherche"
        >
          Filtre : « {{ searchTerm }} » ✕
        </button>
        <span class="font-mono text-xs font-semibold text-[#524E46] bg-white border-[1.5px] border-[#141414] rounded-lg px-3 py-1.5">
          {{ isLoading ? 'Chargement...' : `${filteredSaes.length} SAE` }}
        </span>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="i in 3" :key="i" class="neo-card-flat h-[290px] bg-[#EFEAD9] animate-pulse"></div>
    </div>

    <!-- Grid des SAE -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <article
        v-for="(sae, index) in filteredSaes"
        :key="sae.id"
        class="neo-card neo-interactive overflow-hidden flex flex-col bg-white"
      >
        <!-- Tactile Studio Cover -->
        <div
          class="h-36 p-5 flex flex-col justify-between border-b-[1.5px] border-[#141414] bg-studio-dots"
          :style="{ backgroundColor: coverColors[index % coverColors.length] }"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="neo-badge bg-white text-[#141414]">
              Semestre {{ sae.semestre || '—' }}
            </span>
            <span class="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-[#141414] text-[#F6F3EA]">
              {{ sae.anneeUniversitaire || 'MMI' }}
            </span>
          </div>
          <span class="font-display text-4xl font-extrabold leading-none text-[#141414]/20 select-none">
            S0{{ sae.semestre || 1 }}
          </span>
        </div>

        <!-- Content -->
        <div class="p-6 flex flex-col flex-1 justify-between gap-5">
          <div>
            <p class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#524E46] mb-1.5">
              {{ extractMatiere(sae.titre) }}
            </p>
            <h3 class="font-display text-lg font-bold text-[#141414] leading-snug">
              {{ sae.titre }}
            </h3>
            <p v-if="sae.dateEcheance" class="font-mono text-xs text-[#787268] mt-2">
              Échéance : {{ new Date(sae.dateEcheance).toLocaleDateString('fr-FR') }}
            </p>
          </div>

          <router-link :to="'/student/sae-detail/' + sae.id" class="neo-btn neo-btn-primary w-full py-2.5 text-sm no-underline">
            Consulter la SAE →
          </router-link>
        </div>
      </article>

      <div v-if="filteredSaes.length === 0" class="col-span-full neo-card-flat py-16 px-6 text-center bg-white">
        <p class="font-display text-lg font-bold text-[#141414]">Aucune SAE correspondante</p>
        <p class="text-sm text-[#524E46] mt-1">Vous n'avez aucune SAE dans cette catégorie pour le moment.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '../services/api';
import { toast } from 'vue3-toastify';

const route = useRoute();
const router = useRouter();
const isLoading = ref(true);
const saes = ref([]);
const mesRendus = ref([]);

const coverColors = ['#F4C430', '#95D5B2', '#F4A261', '#BFDBFE', '#DDD6FE', '#FDE68A'];

const statusParamsInfo = {
  'toutes': 'Toutes les SAE',
  'rendues': 'SAE rendues',
  'a-venir': 'SAE à venir',
  'en-correction': 'SAE en correction'
};

const searchTerm = computed(() => String(route.query.q || '').trim());

const clearSearch = () => {
  router.push({ path: route.path, query: {} });
};

const pageTitle = computed(() => {
  return statusParamsInfo[route.params.status] || 'Mes SAE';
});

const loadData = async () => {
  try {
    isLoading.value = true;
    const res = await api.get('/dashboard/etudiant');
    saes.value = res.data.saes || [];
    mesRendus.value = res.data.rendus || [];
  } catch (error) {
    console.error('Erreur API SAE', error);
    toast.error("Erreur de chargement.");
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  loadData();
});

watch(() => route.params.status, () => {
  // Réactif via filteredSaes
});

const extractMatiere = (titre) => {
  if (!titre) return 'Projet MMI';
  const p = titre.split('-');
  return p.length > 1 ? p[1].trim() : 'Projet MMI';
};

const filteredSaes = computed(() => {
  const status = route.params.status;
  const q = searchTerm.value.toLowerCase();
  const now = new Date();

  return saes.value.filter(s => {
    const dEcheance = new Date(s.dateEcheance);
    const aUnRendu = !!mesRendus.value.find(r => r.saeId === s.id);

    let matchesStatus = true;
    if (status === 'rendues') matchesStatus = aUnRendu;
    else if (status === 'en-correction') matchesStatus = !aUnRendu && dEcheance < now;
    else if (status === 'a-venir') matchesStatus = !aUnRendu && dEcheance >= now;

    if (!matchesStatus) return false;
    if (!q) return true;

    return (s.titre || '').toLowerCase().includes(q) || (s.description || '').toLowerCase().includes(q);
  });
});
</script>
