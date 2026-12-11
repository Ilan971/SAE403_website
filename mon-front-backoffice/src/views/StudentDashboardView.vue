<template>
  <div class="space-y-8 relative max-w-7xl mx-auto">
    <!-- Header -->
    <div class="pb-6 border-b-[1.5px] border-[#141414]">
      <span class="neo-badge bg-[#FFE5DC] text-[#9B2226] mb-2">ESPACE ÉTUDIANT</span>
      <h2 class="font-display text-3xl sm:text-4xl font-extrabold text-[#141414] tracking-tight">Tableau de bord</h2>
      <p class="mt-1.5 text-sm text-[#524E46] font-medium">
        Suivez vos projets SAE en cours, vos échéances et l'historique de vos rendus.
      </p>
    </div>

    <!-- Chargement -->
    <div v-if="isLoading" class="space-y-6">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div v-for="i in 4" :key="i" class="neo-card-flat h-[140px] bg-[#EFEAD9] animate-pulse"></div>
      </div>
      <div class="neo-card-flat h-[220px] bg-[#EFEAD9] animate-pulse"></div>
    </div>

    <template v-else>
      <!-- Overview Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <router-link
          v-for="sae in saesOverview"
          :key="sae.id"
          :to="'/student/sae/' + sae.statusKey"
          class="neo-card-sm neo-interactive p-5 flex flex-col justify-between min-h-[144px] no-underline"
        >
          <div class="flex justify-between items-start gap-3">
            <span class="font-mono text-xs font-semibold text-[#524E46] tabular-nums">
              {{ new Date(sae.dateEcheance).toLocaleDateString('fr-FR') }}
            </span>
            <div
              :class="sae.iconBg"
              class="w-10 h-10 rounded-lg border-[1.5px] border-[#141414] flex items-center justify-center shadow-[2px_2px_0px_#141414] shrink-0"
            >
              <component :is="sae.icon" class="w-5 h-5" />
            </div>
          </div>
          <div class="mt-4">
            <h3 class="font-display text-xl font-extrabold text-[#141414] truncate" :title="sae.titre">
              {{ sae.shortTitre || sae.titre }}
            </h3>
            <span class="inline-block mt-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border border-[#141414]" :class="sae.badgeClass">
              {{ sae.statusText }}
            </span>
          </div>
        </router-link>
      </div>

      <!-- Featured SAE Spotlight -->
      <div
        v-if="featuredSae"
        class="neo-card bg-white text-[#141414] p-7 sm:p-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8"
      >
        <div class="flex-1 space-y-5 min-w-0">
          <div class="flex flex-wrap items-center gap-2.5">
            <span class="neo-badge bg-[#F4C430] text-[#141414]">
              PROJET PRIORITAIRE
            </span>
            <span class="font-mono text-xs font-semibold text-[#524E46] uppercase">
              Semestre {{ featuredSae.semestre }}
            </span>
          </div>

          <h3 class="font-display text-3xl sm:text-4xl font-extrabold text-[#141414] leading-tight">
            {{ featuredSae.titre }}
          </h3>

          <div class="w-full max-w-lg space-y-2.5 pt-2">
            <div class="flex items-center justify-between text-xs font-mono">
              <span class="text-[#524E46] font-semibold">
                Échéance : {{ new Date(featuredSae.dateEcheance).toLocaleDateString('fr-FR') }} · {{ featuredProgressLabel }}
              </span>
              <span class="text-[#141414] font-bold tabular-nums">{{ featuredProgress }}%</span>
            </div>
            <div class="w-full h-3.5 bg-[#F6F3EA] rounded-md overflow-hidden border-[1.5px] border-[#141414]">
              <div
                class="h-full bg-[#F4C430] transition-all duration-500"
                :class="featuredProgress > 0 && featuredProgress < 100 ? 'border-r-[1.5px] border-[#141414]' : ''"
                :style="{ width: featuredProgress + '%' }"
              ></div>
            </div>
          </div>
        </div>

        <div class="flex flex-col gap-3 w-full md:w-[230px] shrink-0">
          <router-link
            :to="'/student/sae-detail/' + featuredSae.id"
            class="neo-btn neo-btn-primary w-full py-3 text-sm no-underline"
          >
            Consulter les consignes
          </router-link>
          <button
            @click="openUploadModal(featuredSae)"
            class="neo-btn neo-btn-ghost w-full py-3 text-sm"
          >
            Déposer un document
          </button>
        </div>
      </div>

      <!-- Détails des rendus (Tableau) -->
      <section class="neo-card-flat overflow-hidden bg-white">
        <div class="px-6 py-4 bg-[#EFEAD9] border-b-[1.5px] border-[#141414] flex flex-wrap justify-between items-center gap-3">
          <h3 class="font-display text-lg font-bold text-[#141414]">Détails des rendus</h3>
          <select v-model="filterMonth" class="neo-input px-3.5 py-1.5 text-xs font-semibold cursor-pointer">
            <option value="">Tous les mois</option>
            <option value="1">Janvier</option>
            <option value="2">Février</option>
            <option value="3">Mars</option>
            <option value="4">Avril</option>
            <option value="5">Mai</option>
            <option value="6">Juin</option>
            <option value="7">Juillet</option>
            <option value="8">Août</option>
            <option value="9">Septembre</option>
            <option value="10">Octobre</option>
            <option value="11">Novembre</option>
            <option value="12">Décembre</option>
          </select>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr class="bg-[#F6F3EA] border-b-[1.5px] border-[#141414] text-[#524E46] font-mono text-[11px] font-semibold uppercase tracking-wider">
                <th scope="col" class="py-3.5 px-6">Nom du projet</th>
                <th scope="col" class="py-3.5 px-6">Matière</th>
                <th scope="col" class="py-3.5 px-6">Date</th>
                <th scope="col" class="py-3.5 px-6">Fichier</th>
                <th scope="col" class="py-3.5 px-6 text-right">Statut</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#DCD5C4] text-sm">
              <tr v-for="rendu in filteredRendus" :key="rendu.id" class="hover:bg-[#FFFDF7] transition-colors">
                <td class="py-4 px-6 font-bold text-[#141414]">
                  <div class="flex items-center gap-3">
                    <div class="w-8 h-8 rounded-md bg-[#FFF5CF] border border-[#141414] flex items-center justify-center font-mono text-[11px] font-bold text-[#141414] shrink-0">
                      SAE
                    </div>
                    <span>{{ shortName(rendu.sae?.titre) || 'SAE Inconnue' }}</span>
                  </div>
                </td>
                <td class="py-4 px-6 text-[#524E46] font-medium">{{ extractMatiere(rendu.sae?.titre) }}</td>
                <td class="py-4 px-6 font-mono text-xs text-[#524E46] tabular-nums">{{ formatDateDisplay(rendu.dateDepot) }}</td>
                <td class="py-4 px-6 font-mono text-xs text-[#524E46]">{{ rendu.nom || '—' }}</td>
                <td class="py-4 px-6 text-right">
                  <span class="neo-badge bg-[#D8F3DC] text-[#1B4332]">
                    Remis ✓
                  </span>
                </td>
              </tr>
              <tr v-if="filteredRendus.length === 0">
                <td colspan="5" class="px-6 py-12 text-center text-[#524E46] text-sm font-medium">
                  Aucun rendu soumis pour cette période.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>

    <!-- Modal d'Upload -->
    <Teleport to="body">
      <div v-if="showModal" class="relative z-[100]" aria-labelledby="modal-title" role="dialog" aria-modal="true">
        <div class="fixed inset-0 bg-[#141414]/50 transition-opacity"></div>
        <div class="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div class="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
            <div class="neo-card overflow-hidden text-left sm:my-8 sm:w-full sm:max-w-md bg-white">
              <div class="bg-[#EFEAD9] px-6 py-4 border-b-[1.5px] border-[#141414] flex justify-between items-center">
                <h3 class="font-display text-lg font-bold text-[#141414]">Déposer un document</h3>
                <button @click="closeModal" class="w-8 h-8 rounded-lg border-[1.5px] border-[#141414] bg-white hover:bg-[#F6F3EA] flex items-center justify-center text-[#141414] cursor-pointer">
                  <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                  </svg>
                </button>
              </div>
              <form @submit.prevent="submitUpload">
                <div class="p-6 space-y-4">
                  <div>
                    <label class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">SAE sélectionnée</label>
                    <input type="text" disabled :value="selectedSae?.titre" class="neo-input block w-full bg-[#EFEAD9] text-[#524E46] px-3.5 py-2.5 text-sm font-semibold cursor-not-allowed" />
                  </div>
                  <div>
                    <label class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">Nom de votre dépôt</label>
                    <input type="text" required v-model="uploadData.nom" placeholder="Ex: Rendu_Final_John_Doe" class="neo-input block w-full px-3.5 py-2.5 text-sm font-medium" />
                  </div>
                  <div>
                    <label class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">Fichier à téléverser</label>
                    <input
                      type="file"
                      required
                      @change="handleFileChange"
                      class="block w-full text-xs text-[#524E46] file:mr-3 file:py-2 file:px-3.5 file:rounded-lg file:border-[1.5px] file:border-[#141414] file:text-xs file:font-bold file:bg-[#FFF5CF] file:text-[#141414] hover:file:bg-[#F4C430] file:cursor-pointer"
                    />
                  </div>
                  <div v-if="formError" class="text-sm font-semibold text-[#9B2226] bg-[#FFE5DC] border-[1.5px] border-[#141414] p-3 rounded-lg">
                    {{ formError }}
                  </div>
                </div>
                <div class="bg-[#EFEAD9] px-6 py-4 border-t-[1.5px] border-[#141414] flex flex-row-reverse gap-3">
                  <button type="submit" :disabled="isUploading" class="neo-btn neo-btn-primary px-5 py-2.5 text-sm">
                    {{ isUploading ? 'Envoi...' : 'Confirmer le dépôt' }}
                  </button>
                  <button type="button" @click="closeModal" class="neo-btn neo-btn-ghost px-5 py-2.5 text-sm">
                    Annuler
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, h } from 'vue';
import api from '../services/api';
import { toast } from 'vue3-toastify';

const isLoading = ref(true);
const saes = ref([]);
const mesRendus = ref([]);

const filterMonth = ref('');

const filteredRendus = computed(() => {
  if (!filterMonth.value) return mesRendus.value;
  return mesRendus.value.filter(r => {
    if (!r.dateDepot) return false;
    const d = new Date(r.dateDepot);
    return (d.getMonth() + 1).toString() === filterMonth.value;
  });
});

const formatDateDisplay = (dateString) => {
  if (!dateString) return '—';
  const d = new Date(dateString);
  const dateStr = d.toLocaleDateString('fr-FR');
  const timeStr = d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  return `${dateStr} · ${timeStr}`;
};

const showModal = ref(false);
const isUploading = ref(false);
const formError = ref('');
const selectedSae = ref(null);
const uploadData = ref({ nom: '', file: null });

const UsersIcon = (props) => h('svg', { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', ...props }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': 2, d: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' })]);
const BoxIcon = (props) => h('svg', { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', ...props }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': 2, d: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' })]);
const ChartIcon = (props) => h('svg', { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', ...props }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': 2, d: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' })]);
const RefreshIcon = (props) => h('svg', { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', ...props }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': 2, d: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' })]);

const loadDashboard = async () => {
  try {
    const res = await api.get('/dashboard/etudiant');
    saes.value = res.data.saes || [];
    mesRendus.value = res.data.rendus || [];
  } catch (error) {
    console.error('Erreur API Dashboard Etudiant', error);
    toast.error("Erreur lors du chargement des données.");
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  loadDashboard();
});

const shortName = (titre) => {
  if (!titre) return '';
  return titre.split('-')[0].trim();
};

const extractMatiere = (titre) => {
  if (!titre) return 'Inconnue';
  const p = titre.split('-');
  return p.length > 1 ? p[1].trim() : titre;
};

const saesOverview = computed(() => {
  if (!saes.value) return [];
  const now = new Date();

  return saes.value.map((s) => {
    const dEcheance = s.dateEcheance ? new Date(s.dateEcheance) : null;
    const aUnRendu = mesRendus.value.some(r => r.saeId === s.id);

    let colorBg = 'bg-[#D8F3DC] text-[#1B4332]';
    let badgeClass = 'bg-[#D8F3DC] text-[#1B4332]';
    let icon = UsersIcon;
    let pStatus = 'Rendue';
    let sKey = 'rendues';

    if (!aUnRendu && dEcheance && dEcheance < now) {
      colorBg = 'bg-[#FFE5DC] text-[#9B2226]';
      badgeClass = 'bg-[#FFE5DC] text-[#9B2226]';
      icon = ChartIcon;
      pStatus = 'En correction';
      sKey = 'en-correction';
    } else if (!aUnRendu) {
      colorBg = 'bg-[#FFF5CF] text-[#141414]';
      badgeClass = 'bg-[#FFF5CF] text-[#141414]';
      icon = BoxIcon;
      pStatus = 'À venir';
      sKey = 'a-venir';
    }

    return {
      ...s,
      shortTitre: shortName(s.titre),
      statusText: pStatus,
      statusKey: sKey,
      icon,
      iconBg: colorBg,
      badgeClass
    };
  }).slice(0, 4);
});

const featuredSae = computed(() => {
  if (saes.value.length === 0) return null;
  const now = new Date();
  const upcomingUnsubmitted = saes.value.find(s =>
    !mesRendus.value.some(r => r.saeId === s.id) &&
    s.dateEcheance && new Date(s.dateEcheance) >= now
  );
  if (upcomingUnsubmitted) return upcomingUnsubmitted;

  const anyUnsubmitted = saes.value.find(s => !mesRendus.value.some(r => r.saeId === s.id));
  return anyUnsubmitted || saes.value[0];
});

const featuredProgress = computed(() => {
  if (!featuredSae.value) return 0;
  const hasSubmission = mesRendus.value.some(r => r.saeId === featuredSae.value.id);
  if (hasSubmission) return 100;
  const hasConsignes = (featuredSae.value.documents || []).length > 0;
  return hasConsignes ? 50 : 25;
});

const featuredProgressLabel = computed(() => {
  if (!featuredSae.value) return '';
  const hasSubmission = mesRendus.value.some(r => r.saeId === featuredSae.value.id);
  if (hasSubmission) return 'Travail déposé';
  const hasConsignes = (featuredSae.value.documents || []).length > 0;
  return hasConsignes ? 'Consignes disponibles' : 'En attente de dépôt';
});

const openUploadModal = (sae) => {
  formError.value = '';
  uploadData.value = { nom: '', file: null };
  selectedSae.value = sae;
  showModal.value = true;
};

const closeModal = () => { showModal.value = false; };

const handleFileChange = (e) => {
  uploadData.value.file = e.target.files[0];
};

const submitUpload = async () => {
  if (!uploadData.value.file) {
    formError.value = "Un fichier est requis.";
    return;
  }
  isUploading.value = true;
  formError.value = '';

  const formData = new FormData();
  formData.append('fichier', uploadData.value.file);
  formData.append('nom', uploadData.value.nom);
  formData.append('type', 'rendu');
  formData.append('saeId', selectedSae.value.id);

  try {
    await api.post('/documents', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    toast.success("Document déposé avec succès !");
    closeModal();
    await loadDashboard();
  } catch (error) {
    formError.value = error.response?.data?.message || "Erreur de téléversement.";
  } finally {
    isUploading.value = false;
  }
};
</script>
