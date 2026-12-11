<template>
  <div class="space-y-8">
    <!-- Header & Filtres -->
    <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 pb-6 border-b-[1.5px] border-[#141414]">
      <div>
        <span class="neo-badge bg-[#EFEAD9] text-[#141414] mb-2">
          {{ authStore.user?.role === 'ROLE_ADMIN' ? 'ADMINISTRATION' : 'SUPERVISION PÉDAGOGIQUE' }}
        </span>
        <h2 class="font-display text-3xl sm:text-4xl font-extrabold text-[#141414] tracking-tight">
          {{ authStore.user?.role === 'ROLE_ADMIN' ? 'Tableau de bord Admin' : 'Tableau de bord Enseignant' }}
        </h2>
        <p class="mt-1.5 text-sm text-[#524E46] font-medium">
          Supervision globale, avancement réel des SAE et suivi des livrables déposés.
        </p>
      </div>

      <div class="flex flex-wrap gap-2.5">
        <select
          v-model="filterSemestre"
          class="neo-input px-3.5 py-2 text-xs font-semibold cursor-pointer min-w-[148px]"
        >
          <option value="">Tous les semestres</option>
          <option value="1">Semestre 1</option>
          <option value="2">Semestre 2</option>
          <option value="3">Semestre 3</option>
          <option value="4">Semestre 4</option>
          <option value="5">Semestre 5</option>
          <option value="6">Semestre 6</option>
        </select>

        <select
          v-model="filterAnnee"
          class="neo-input px-3.5 py-2 text-xs font-semibold cursor-pointer min-w-[148px]"
        >
          <option value="">Toutes les années</option>
          <option v-for="annee in availableYears" :key="annee" :value="annee">{{ annee }}</option>
        </select>

        <select
          v-model="filterEtat"
          class="neo-input px-3.5 py-2 text-xs font-semibold cursor-pointer min-w-[148px]"
        >
          <option value="">Tous les états</option>
          <option value="en_cours">En cours</option>
          <option value="a_corriger">À corriger</option>
        </select>
      </div>
    </div>

    <!-- Skeletons (Chargement) -->
    <div v-if="isLoading" class="space-y-6">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div v-for="i in 4" :key="i" class="neo-card-flat h-[112px] bg-[#EFEAD9] animate-pulse"></div>
      </div>
      <div class="neo-card-flat h-[300px] bg-[#EFEAD9] animate-pulse"></div>
    </div>

    <!-- Contenu Principal -->
    <div v-else class="space-y-8">
      <!-- Stats Row : KPI réels -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="SAE Supervisées"
          :value="filteredSaes.length"
          subtitle="Sur ce filtre actuel"
          color="blue"
          :to="`${basePath}/sae`"
        >
          <template #icon>
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </template>
        </StatCard>

        <StatCard
          title="Étudiants assignés"
          :value="uniqueStudentsCount"
          subtitle="Répartis sur les SAE"
          color="purple"
        >
          <template #icon>
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </template>
        </StatCard>

        <StatCard
          title="Rendus déposés"
          :value="filteredSubmissions.length"
          subtitle="Livrables étudiants reçus"
          color="orange"
          :to="authStore.user?.role === 'ROLE_PROF' ? '/teacher/documents' : `${basePath}/sae`"
        >
          <template #icon>
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </template>
        </StatCard>

        <StatCard
          title="Taux de remise"
          :value="`${globalCompletionRate}%`"
          subtitle="Rendus / étudiants assignés"
          color="green"
        >
          <template #icon>
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </template>
        </StatCard>
      </div>

      <!-- Vue Globale par SAE (Progressions réelles) -->
      <section class="neo-card-sm overflow-hidden">
        <div class="px-6 py-4 bg-[#EFEAD9] border-b-[1.5px] border-[#141414] flex items-center justify-between gap-4">
          <h3 class="font-display text-lg font-bold text-[#141414]">Vue globale & avancement</h3>
          <span class="font-mono text-xs font-semibold text-[#524E46]">
            {{ Math.min(filteredSaes.length, 6) }} / {{ filteredSaes.length }} affichées
          </span>
        </div>

        <div v-if="filteredSaes.length > 0" class="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 bg-white">
          <div
            v-for="sae in filteredSaes.slice(0, 6)"
            :key="sae.id"
            class="bg-[#F6F3EA] rounded-xl p-5 border-[1.5px] border-[#141414] neo-interactive flex flex-col justify-between"
          >
            <div>
              <div class="flex justify-between items-start gap-3 mb-4">
                <div class="min-w-0">
                  <h4 class="font-display text-[#141414] font-bold text-base leading-snug truncate" :title="sae.titre">
                    {{ sae.titre }}
                  </h4>
                  <p class="font-mono text-[11px] text-[#524E46] mt-1">
                    S{{ sae.semestre }} · Échéance : {{ formatDateShort(sae.dateEcheance) || 'Non spécifiée' }}
                  </p>
                </div>
                <span
                  class="neo-badge shrink-0"
                  :class="sae._etat === 'en_cours'
                    ? 'bg-[#D8F3DC] text-[#1B4332]'
                    : 'bg-[#FFE5DC] text-[#9B2226]'"
                >
                  {{ sae._etat === 'en_cours' ? 'En cours' : 'À corriger' }}
                </span>
              </div>

              <div class="mt-4">
                <div class="flex justify-between font-mono text-[11px] mb-1.5 font-semibold uppercase tracking-wider">
                  <span class="text-[#524E46]">Taux de remise</span>
                  <span class="text-[#141414] tabular-nums">{{ sae._progress }}%</span>
                </div>
                <div class="h-3 w-full bg-white rounded-md overflow-hidden border-[1.5px] border-[#141414]">
                  <div
                    class="h-full bg-[#F4C430] transition-all duration-700"
                    :class="sae._progress > 0 && sae._progress < 100 ? 'border-r-[1.5px] border-[#141414]' : ''"
                    :style="`width: ${sae._progress}%`"
                  ></div>
                </div>
              </div>
            </div>

            <div class="mt-5 pt-4 border-t border-[#DCD5C4] flex justify-between items-center text-xs">
              <span class="text-[#524E46] font-medium">
                <strong class="font-mono text-[#141414]">{{ sae._rendusCount }}</strong>
                rendu{{ sae._rendusCount > 1 ? 's' : '' }}
                <span v-if="sae._studentsCount > 0" class="text-[#787268]"> / {{ sae._studentsCount }} étud.</span>
              </span>
              <router-link
                :to="`${basePath}/sae/${sae.id}`"
                class="font-mono font-semibold text-[#141414] underline decoration-2 decoration-[#F4C430] underline-offset-4 hover:text-[#2D6A4F] transition-colors"
              >
                Détails →
              </router-link>
            </div>
          </div>
        </div>

        <div v-else class="text-center py-12 bg-white text-sm text-[#524E46] font-medium">
          Aucune SAE ne correspond aux filtres sélectionnés.
        </div>
      </section>

      <!-- File de corrections (Livrables réels) -->
      <section class="neo-card-flat overflow-hidden">
        <div class="px-6 py-4 border-b-[1.5px] border-[#141414] flex flex-wrap justify-between items-center gap-3 bg-[#EFEAD9]">
          <h3 class="font-display text-lg font-bold text-[#141414] flex items-center gap-2.5">
            <span class="w-2.5 h-2.5 rounded-sm bg-[#E76F51] border border-[#141414]"></span>
            Derniers livrables à évaluer
          </h3>
          <router-link
            :to="authStore.user?.role === 'ROLE_PROF' ? '/teacher/documents' : `${basePath}/sae`"
            class="neo-btn neo-btn-ghost px-3.5 py-1.5 text-xs font-mono uppercase no-underline"
          >
            Voir tout →
          </router-link>
        </div>

        <div class="w-full overflow-x-auto bg-white">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="text-[#524E46] font-mono text-[11px] font-semibold uppercase tracking-wider border-b-[1.5px] border-[#141414] bg-[#F6F3EA]">
                <th class="py-3.5 px-6">Projet SAE concerné</th>
                <th class="py-3.5 px-6">Étudiant</th>
                <th class="py-3.5 px-6">Date de dépôt</th>
                <th class="py-3.5 px-6">Fichier joint</th>
                <th class="py-3.5 px-6">Statut SAE</th>
                <th class="py-3.5 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody class="text-sm divide-y divide-[#DCD5C4]">
              <tr
                v-for="doc in filteredSubmissions.slice(0, 6)"
                :key="'sub_' + doc.id"
                class="hover:bg-[#FFFDF7] transition-colors"
              >
                <td class="py-4 px-6 font-bold text-[#141414]">
                  {{ doc.sae?.titre || `SAE #${doc.saeId}` }}
                </td>
                <td class="py-4 px-6 font-medium text-[#524E46]">
                  {{ doc.user ? `${doc.user.prenom} ${doc.user.nom}` : 'Étudiant inconnu' }}
                </td>
                <td class="py-4 px-6 font-mono text-xs text-[#524E46] tabular-nums">
                  {{ formatDateTime(doc.dateDepot) }}
                </td>
                <td class="py-4 px-6">
                  <a
                    :href="doc.cheminFichier"
                    target="_blank"
                    class="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#141414] hover:text-[#2D6A4F] transition-colors"
                  >
                    <svg class="h-4 w-4 text-[#524E46] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                    </svg>
                    <span class="underline decoration-[#DCD5C4] underline-offset-4 max-w-[180px] truncate">{{ doc.nom }}</span>
                  </a>
                </td>
                <td class="py-4 px-6">
                  <span
                    class="neo-badge"
                    :class="getSaeStatus(doc.saeId) === 'en_cours'
                      ? 'bg-[#D8F3DC] text-[#1B4332]'
                      : 'bg-[#FFE5DC] text-[#9B2226]'"
                  >
                    {{ getSaeStatus(doc.saeId) === 'en_cours' ? 'En cours' : 'À corriger' }}
                  </span>
                </td>
                <td class="py-4 px-6 text-right">
                  <router-link
                    :to="`${basePath}/sae/${doc.saeId}`"
                    class="neo-btn neo-btn-ghost px-3.5 py-1.5 text-xs no-underline"
                  >
                    Évaluer
                  </router-link>
                </td>
              </tr>
              <tr v-if="filteredSubmissions.length === 0">
                <td colspan="6" class="text-center py-12 text-sm text-[#524E46] font-medium">
                  Aucun livrable déposé pour les filtres sélectionnés.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useAuthStore } from '../stores/authStore';
import api from '../services/api';
import StatCard from '../components/StatCard.vue';

const authStore = useAuthStore();
const saes = ref([]);
const submissions = ref([]);
const isLoading = ref(true);

const basePath = computed(() => {
  return authStore.user?.role === 'ROLE_ADMIN' ? '/admin' : '/teacher';
});

const filterSemestre = ref('');
const filterAnnee = ref('');
const filterEtat = ref('');

const availableYears = computed(() => {
  const years = new Set(saes.value.map(s => s.anneeUniversitaire).filter(Boolean));
  return Array.from(years).sort().reverse();
});

const filteredSaes = computed(() => {
  return saes.value.filter(sae => {
    const matchSemestre = !filterSemestre.value || String(sae.semestre) === filterSemestre.value;
    const matchAnnee = !filterAnnee.value || sae.anneeUniversitaire === filterAnnee.value;
    const matchEtat = !filterEtat.value || sae._etat === filterEtat.value;
    return matchSemestre && matchAnnee && matchEtat;
  });
});

const filteredSaeIds = computed(() => new Set(filteredSaes.value.map(s => s.id)));

const filteredSubmissions = computed(() => {
  return submissions.value.filter(doc => filteredSaeIds.value.has(doc.saeId));
});

const uniqueStudentsCount = computed(() => {
  const ids = new Set();
  filteredSaes.value.forEach(sae => {
    (sae.users || []).forEach(u => {
      if (u.role === 'ROLE_USER') ids.add(u.id);
    });
  });
  return ids.size;
});

const globalCompletionRate = computed(() => {
  let totalExpected = 0;
  let totalSubmitted = 0;
  filteredSaes.value.forEach(sae => {
    totalExpected += sae._studentsCount;
    totalSubmitted += Math.min(sae._rendusCount, sae._studentsCount || sae._rendusCount);
  });
  if (totalExpected === 0) return totalSubmitted > 0 ? 100 : 0;
  return Math.min(Math.round((totalSubmitted / totalExpected) * 100), 100);
});

const getSaeStatus = (saeId) => {
  const found = saes.value.find(s => s.id === saeId);
  return found ? found._etat : 'en_cours';
};

const fetchDashboardData = async () => {
  try {
    const [resSaes, resDocs] = await Promise.all([
      api.get('/sae'),
      api.get('/documents')
    ]);

    const loadedSaes = resSaes.data.data || resSaes.data || [];
    const loadedDocs = resDocs.data.data || resDocs.data || [];

    const now = new Date();
    saes.value = loadedSaes.map(sae => {
      const isPast = sae.dateEcheance ? new Date(sae.dateEcheance) < now : false;
      const rendus = (sae.documents || []).filter(d => d.type === 'rendu');
      const students = (sae.users || []).filter(u => u.role === 'ROLE_USER');
      const progress = students.length > 0
        ? Math.min(Math.round((rendus.length / students.length) * 100), 100)
        : (rendus.length > 0 ? 100 : 0);

      return {
        ...sae,
        _etat: isPast ? 'a_corriger' : 'en_cours',
        _rendusCount: rendus.length,
        _studentsCount: students.length,
        _progress: progress
      };
    });

    submissions.value = loadedDocs
      .filter(doc => doc.type === 'rendu')
      .sort((a, b) => new Date(b.dateDepot || 0) - new Date(a.dateDepot || 0));
  } catch (error) {
    console.error('Erreur lors du chargement du tableau de bord:', error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  fetchDashboardData();
});

const formatDateShort = (dateString) => {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('fr-FR');
};

const formatDateTime = (dateString) => {
  if (!dateString) return '—';
  const d = new Date(dateString);
  return `${d.toLocaleDateString('fr-FR')} · ${d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`;
};
</script>
