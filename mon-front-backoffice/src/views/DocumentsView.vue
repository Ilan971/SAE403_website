<template>
  <div class="space-y-6 relative">
    <!-- Header -->
    <div class="pb-6 border-b-[1.5px] border-[#141414]">
      <span class="neo-badge bg-[#D8F3DC] text-[#1B4332] mb-2">BOÎTE DE RÉCEPTION</span>
      <h2 class="font-display text-3xl sm:text-4xl font-extrabold text-[#141414] tracking-tight">Documents reçus (Livrables)</h2>
      <p class="mt-1.5 text-sm text-[#524E46] font-medium">
        Consultez les rendus et livrables déposés par les étudiants pour chaque projet SAE.
      </p>
    </div>

    <!-- Table -->
    <div class="neo-card-flat overflow-hidden relative bg-white">
      <div v-if="isLoading" class="absolute inset-0 bg-[#F6F3EA]/80 z-10 flex items-center justify-center">
        <span class="neo-badge bg-[#F4C430] text-[#141414] px-4 py-2">CHARGEMENT...</span>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-[#EFEAD9] border-b-[1.5px] border-[#141414] text-[#524E46] font-mono text-[11px] font-semibold uppercase tracking-wider">
              <th scope="col" class="py-3.5 px-6">Nom du fichier</th>
              <th scope="col" class="py-3.5 px-6">Déposé par</th>
              <th scope="col" class="py-3.5 px-6">Projet (SAE)</th>
              <th scope="col" class="py-3.5 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#DCD5C4] text-sm">
            <tr v-for="doc in documents" :key="doc.id" class="hover:bg-[#FFFDF7] transition-colors">
              <td class="py-4 px-6">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-lg bg-[#DBEAFE] text-[#1E3A8A] border-[1.5px] border-[#141414] flex shrink-0 items-center justify-center">
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                    </svg>
                  </div>
                  <div class="font-bold text-[#141414] truncate max-w-xs" :title="doc.nom">{{ doc.nom }}</div>
                </div>
              </td>
              <td class="py-4 px-6 font-medium text-[#524E46]">
                {{ doc.user ? doc.user.prenom + ' ' + doc.user.nom : 'Étudiant inconnu' }}
              </td>
              <td class="py-4 px-6">
                <router-link
                  v-if="doc.sae"
                  :to="'/teacher/sae/' + doc.saeId"
                  class="neo-badge bg-[#FFF5CF] text-[#141414] hover:bg-[#F4C430] transition-colors"
                >
                  {{ doc.sae.titre }} →
                </router-link>
                <span v-else class="neo-badge bg-[#EFEAD9] text-[#787268]">SAE supprimée</span>
              </td>
              <td class="py-4 px-6 text-right">
                <a :href="doc.cheminFichier" target="_blank" download class="neo-btn neo-btn-ghost px-3.5 py-1.5 text-xs">
                  <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Télécharger
                </a>
              </td>
            </tr>
            <tr v-if="!isLoading && documents.length === 0">
              <td colspan="4" class="px-6 py-16 text-center">
                <div class="w-12 h-12 mx-auto rounded-lg bg-[#EFEAD9] border-[1.5px] border-[#141414] flex items-center justify-center mb-4">
                  <svg class="h-6 w-6 text-[#141414]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <p class="font-display text-base font-bold text-[#141414]">Aucun livrable</p>
                <p class="text-sm text-[#524E46] mt-1">Aucun étudiant n'a envoyé de documents récemment.</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../services/api';

const documents = ref([]);
const isLoading = ref(true);

const loadData = async () => {
  try {
    const res = await api.get('/documents');
    const allDocs = res.data.data || res.data || [];
    documents.value = allDocs.filter(doc => doc.type === 'rendu');
    documents.value.reverse();
  } catch (error) {
    console.error('Erreur API Documents:', error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  loadData();
});
</script>
