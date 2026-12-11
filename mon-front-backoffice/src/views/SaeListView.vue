<template>
  <div class="space-y-6 relative">
    <!-- Header principal -->
    <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-6 border-b-[1.5px] border-[#141414]">
      <div>
        <span class="neo-badge bg-[#EFEAD9] text-[#141414] mb-2">CATALOGUE PÉDAGOGIQUE</span>
        <h2 class="font-display text-3xl sm:text-4xl font-extrabold text-[#141414] tracking-tight">Liste des SAE</h2>
        <p class="mt-1.5 text-sm text-[#524E46] font-medium">
          Consultez et gérez l'ensemble des projets SAE supervisés.
        </p>
      </div>
      <div>
        <button @click="openCreateModal" type="button" class="neo-btn neo-btn-primary px-5 py-2.5 text-sm">
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Nouvelle SAE
        </button>
      </div>
    </div>

    <!-- Filtres et Recherche -->
    <div class="flex flex-col sm:flex-row gap-3" v-if="!isLoading && saes.length > 0">
      <div class="relative flex-1">
        <svg class="h-4 w-4 text-[#524E46] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clip-rule="evenodd" />
        </svg>
        <input
          type="text"
          id="search"
          v-model="searchQuery"
          class="neo-input block w-full py-2.5 pl-10 pr-4 text-sm font-medium"
          placeholder="Rechercher une SAE par titre..."
        />
      </div>
      <div class="sm:w-56">
        <select
          id="semester-filter"
          v-model="selectedSemester"
          class="neo-input block w-full py-2.5 px-3.5 text-sm font-semibold cursor-pointer"
        >
          <option value="">Tous les semestres</option>
          <option value="1">Semestre 1</option>
          <option value="2">Semestre 2</option>
          <option value="3">Semestre 3</option>
          <option value="4">Semestre 4</option>
          <option value="5">Semestre 5</option>
          <option value="6">Semestre 6</option>
        </select>
      </div>
    </div>

    <!-- Skeleton Loader -->
    <div v-if="isLoading" class="neo-card-flat p-6 bg-white space-y-4 animate-pulse">
      <div class="h-6 bg-[#EFEAD9] rounded w-1/4"></div>
      <div class="h-10 bg-[#F6F3EA] rounded w-full"></div>
      <div class="h-10 bg-[#F6F3EA] rounded w-full"></div>
      <div class="h-10 bg-[#F6F3EA] rounded w-full"></div>
    </div>

    <!-- Empty State (Aucune SAE en BDD) -->
    <div v-else-if="saes.length === 0" class="neo-card-flat px-6 py-16 bg-white flex flex-col items-center justify-center text-center">
      <div class="w-14 h-14 rounded-xl bg-[#FFF5CF] border-[1.5px] border-[#141414] flex items-center justify-center mb-5 shadow-[3px_3px_0px_#141414]">
        <svg class="w-7 h-7 text-[#141414]" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      </div>
      <h3 class="font-display text-xl font-bold text-[#141414]">Aucune SAE trouvée</h3>
      <p class="text-sm text-[#524E46] mt-2 max-w-md leading-relaxed">
        Il n'y a pour l'instant aucun projet SAE enregistré dans la base de données. Cliquez sur « Nouvelle SAE » pour commencer.
      </p>
    </div>

    <!-- Empty State (Recherche infructueuse) -->
    <div v-else-if="filteredSaes.length === 0" class="neo-card-flat px-6 py-14 bg-white flex flex-col items-center justify-center text-center">
      <div class="w-12 h-12 rounded-xl bg-[#EFEAD9] border-[1.5px] border-[#141414] flex items-center justify-center mb-4">
        <svg class="w-6 h-6 text-[#141414]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <h3 class="font-display text-lg font-bold text-[#141414]">Aucun résultat pour cette recherche</h3>
      <p class="text-sm text-[#524E46] mt-1.5">
        Essayez de modifier vos termes de recherche ou le filtre de semestre.
      </p>
      <button @click="searchQuery = ''; selectedSemester = ''" class="neo-btn neo-btn-ghost mt-6 px-4 py-2 text-xs font-mono uppercase">
        Réinitialiser les filtres
      </button>
    </div>

    <!-- Tableau SAE -->
    <div v-else class="neo-card-flat overflow-hidden relative bg-white">
      <div v-if="isProcessing" class="absolute inset-0 bg-[#F6F3EA]/80 z-10 flex items-center justify-center">
        <span class="neo-badge bg-[#F4C430] text-[#141414] px-4 py-2">CHARGEMENT...</span>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-[#EFEAD9] border-b-[1.5px] border-[#141414] text-[#524E46] font-mono text-[11px] font-semibold uppercase tracking-wider">
              <th scope="col" class="py-3.5 px-5 whitespace-nowrap">Titre</th>
              <th scope="col" class="py-3.5 px-5 whitespace-nowrap">Description</th>
              <th scope="col" class="py-3.5 px-5 whitespace-nowrap">Semestre</th>
              <th scope="col" class="py-3.5 px-5 whitespace-nowrap">Année</th>
              <th scope="col" class="py-3.5 px-5 whitespace-nowrap">Date Limite</th>
              <th scope="col" class="py-3.5 px-5 text-right whitespace-nowrap">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#DCD5C4] text-sm">
            <tr v-for="sae in filteredSaes" :key="sae.id" class="hover:bg-[#FFFDF7] transition-colors group">
              <td class="py-4 px-5 font-bold text-[#141414] max-w-[220px] truncate">
                <router-link
                  :to="authStore.user?.role === 'ROLE_ADMIN' ? `/admin/sae/${sae.id}` : `/teacher/sae/${sae.id}`"
                  class="hover:underline decoration-2 decoration-[#F4C430] underline-offset-4 block truncate"
                >
                  {{ sae.titre }}
                </router-link>
              </td>
              <td class="py-4 px-5 text-[#524E46] max-w-[240px] truncate" :title="sae.description">
                {{ sae.description }}
              </td>
              <td class="py-4 px-5 whitespace-nowrap">
                <span class="neo-badge bg-[#FFF5CF] text-[#141414]">
                  S{{ sae.semestre }}
                </span>
              </td>
              <td class="py-4 px-5 font-mono text-xs text-[#524E46] whitespace-nowrap">
                {{ sae.anneeUniversitaire }}
              </td>
              <td class="py-4 px-5 font-mono text-xs text-[#524E46] whitespace-nowrap tabular-nums">
                <span v-if="sae.dateEcheance" class="inline-flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5 text-[#141414]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {{ new Date(sae.dateEcheance).toLocaleDateString('fr-FR') }}
                </span>
                <span v-else class="italic text-[#787268]">Non définie</span>
              </td>
              <td class="py-4 px-5 text-right whitespace-nowrap space-x-3 font-mono text-xs font-semibold">
                <button @click="openEditModal(sae)" class="text-[#141414] hover:underline decoration-2 decoration-[#F4C430] underline-offset-4 cursor-pointer">
                  Modifier
                </button>
                <button @click="deleteSae(sae.id)" class="text-[#9B2226] hover:underline decoration-2 decoration-[#E76F51] underline-offset-4 cursor-pointer">
                  Supprimer
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal de Formulaire (Création / Modification) -->
    <Teleport to="body">
      <div v-if="showModal" class="relative z-[100]" aria-labelledby="modal-title" role="dialog" aria-modal="true">
        <div class="fixed inset-0 bg-[#141414]/50 transition-opacity"></div>

        <div class="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div class="flex min-h-full items-center justify-center p-4 text-center">
            <div class="neo-card overflow-hidden text-left w-full sm:max-w-xl flex flex-col max-h-[calc(100vh-2rem)] bg-white">
              <!-- Header du modal -->
              <div class="bg-[#EFEAD9] px-6 py-4 border-b-[1.5px] border-[#141414] flex justify-between items-center shrink-0">
                <h3 class="font-display text-lg font-bold text-[#141414]" id="modal-title">
                  {{ isEditing ? 'Modifier la SAE' : 'Créer une nouvelle SAE' }}
                </h3>
                <button @click="closeModal" class="w-8 h-8 rounded-lg border-[1.5px] border-[#141414] bg-white hover:bg-[#F6F3EA] flex items-center justify-center text-[#141414] cursor-pointer">
                  <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                  </svg>
                </button>
              </div>

              <!-- Contenu (Formulaire) -->
              <form @submit.prevent="submitForm" class="flex flex-col overflow-hidden">
                <div class="px-6 py-6 space-y-5 overflow-y-auto flex-1">
                  <!-- Titre -->
                  <div>
                    <label for="titre" class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">Titre de la SAE</label>
                    <input type="text" id="titre" v-model="formData.titre" required class="neo-input block w-full px-3.5 py-2.5 text-sm font-medium" placeholder="ex: SAE 4.03 - API RESTful" />
                  </div>

                  <!-- Description -->
                  <div>
                    <label for="description" class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">Description</label>
                    <textarea id="description" v-model="formData.description" rows="3" required class="neo-input block w-full px-3.5 py-2.5 text-sm font-medium" placeholder="Bref résumé des attendus..."></textarea>
                  </div>

                  <!-- Grid pour Semestre & Année -->
                  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label for="semestre" class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">Semestre</label>
                      <select id="semestre" v-model="formData.semestre" required class="neo-input block w-full px-3.5 py-2.5 text-sm font-semibold">
                        <option :value="1">Semestre 1</option>
                        <option :value="2">Semestre 2</option>
                        <option :value="3">Semestre 3</option>
                        <option :value="4">Semestre 4</option>
                        <option :value="5">Semestre 5</option>
                        <option :value="6">Semestre 6</option>
                      </select>
                    </div>
                    <div>
                      <label for="annee" class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">Année universitaire</label>
                      <input type="text" id="annee" v-model="formData.anneeUniversitaire" required class="neo-input block w-full px-3.5 py-2.5 text-sm font-medium" placeholder="ex: 2025-2026" />
                    </div>
                  </div>

                  <!-- Date Limite -->
                  <div>
                    <label for="dateEcheance" class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">Date d'échéance</label>
                    <input type="date" id="dateEcheance" v-model="formData.dateEcheance" required class="neo-input block w-full px-3.5 py-2.5 text-sm font-mono font-medium" />
                  </div>

                  <!-- Membres Assignés -->
                  <div>
                    <label class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">Membres assignés</label>
                    <div v-if="isLoadingUsers" class="flex justify-center py-4 font-mono text-xs text-[#524E46]">
                      Chargement des utilisateurs...
                    </div>
                    <div v-else class="border-[1.5px] border-[#141414] rounded-lg overflow-hidden bg-white">
                      <div class="px-4 py-3 bg-[#EFEAD9] border-b-[1.5px] border-[#141414] flex flex-col gap-2.5">
                        <div class="flex items-center">
                          <input id="select-all" type="checkbox" :checked="isAllSelected" @change="toggleSelectAll" class="h-4 w-4 accent-[#141414] cursor-pointer" />
                          <label for="select-all" class="ml-2.5 text-xs font-bold text-[#141414] cursor-pointer">Tout sélectionner</label>
                          <span class="ml-auto font-mono text-[11px] font-semibold bg-white px-2 py-0.5 rounded border border-[#141414]">
                            {{ selectedUserIds.length }}/{{ allUsers.length }}
                          </span>
                        </div>
                        <div class="flex flex-wrap gap-2">
                          <button type="button" @click="selectClasse('A')" class="font-mono text-[11px] font-semibold text-[#141414] bg-white hover:bg-[#FFF5CF] py-1 px-2.5 rounded border border-[#141414] cursor-pointer">+ Classe A</button>
                          <button type="button" @click="selectClasse('B')" class="font-mono text-[11px] font-semibold text-[#141414] bg-white hover:bg-[#FFF5CF] py-1 px-2.5 rounded border border-[#141414] cursor-pointer">+ Classe B</button>
                          <button type="button" @click="selectClasse('C')" class="font-mono text-[11px] font-semibold text-[#141414] bg-white hover:bg-[#FFF5CF] py-1 px-2.5 rounded border border-[#141414] cursor-pointer">+ Classe C</button>
                        </div>
                      </div>
                      <ul class="max-h-40 overflow-y-auto divide-y divide-[#DCD5C4]">
                        <li v-for="user in allUsers" :key="user.id" class="px-4 py-2.5 flex items-center hover:bg-[#F6F3EA] transition-colors">
                          <input :id="'modal-user-' + user.id" v-model="selectedUserIds" :value="user.id" type="checkbox" class="h-4 w-4 accent-[#141414] cursor-pointer" />
                          <label :for="'modal-user-' + user.id" class="ml-3 flex flex-col cursor-pointer w-full">
                            <span class="text-sm font-bold text-[#141414]">{{ user.prenom }} {{ user.nom }}</span>
                            <span class="font-mono text-[11px] text-[#524E46]">
                              {{ user.email }} ·
                              <span :class="user.role === 'ROLE_ADMIN' || user.role === 'ROLE_PROF' ? 'text-[#2D6A4F] font-semibold' : 'text-[#524E46]'">
                                {{ user.role === 'ROLE_ADMIN' ? 'Admin' : (user.role === 'ROLE_PROF' ? 'Enseignant' : 'Étudiant') }}
                              </span>
                            </span>
                          </label>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <!-- Documents à joindre -->
                  <div>
                    <label class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">Documents à joindre</label>
                    <div class="border-[1.5px] border-[#141414] rounded-lg overflow-hidden bg-white">
                      <ul v-if="pendingDocuments.length > 0" class="divide-y divide-[#DCD5C4]">
                        <li v-for="(doc, index) in pendingDocuments" :key="index" class="px-4 py-3 flex items-center justify-between hover:bg-[#F6F3EA]">
                          <div class="flex items-center gap-3 min-w-0">
                            <div
                              class="shrink-0 h-8 w-8 rounded-md flex items-center justify-center border border-[#141414]"
                              :class="doc.type === 'consigne' ? 'bg-[#EDE9FE] text-[#4C1D95]' : 'bg-[#D8F3DC] text-[#1B4332]'"
                            >
                              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                              </svg>
                            </div>
                            <div class="min-w-0">
                              <p class="text-sm font-bold text-[#141414] truncate">{{ doc.nom }}</p>
                              <p class="font-mono text-[11px] text-[#524E46]">{{ doc.fichier.name }} · <span class="uppercase font-semibold">{{ doc.type }}</span></p>
                            </div>
                          </div>
                          <button type="button" @click="removePendingDocument(index)" class="shrink-0 text-[#9B2226] hover:bg-[#FFE5DC] p-1.5 rounded-md cursor-pointer">
                            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </li>
                      </ul>
                      <div v-else class="px-4 py-5 text-center">
                        <p class="text-xs text-[#787268]">Aucun document ajouté pour l'instant.</p>
                      </div>

                      <!-- Ajout rapide -->
                      <div class="px-4 py-3 bg-[#EFEAD9] border-t-[1.5px] border-[#141414] space-y-2.5">
                        <div class="flex gap-2">
                          <input type="text" v-model="newDocName" class="neo-input flex-1 text-xs px-3 py-2" placeholder="Nom du document" />
                          <select v-model="newDocType" class="neo-input text-xs font-semibold px-3 py-2">
                            <option value="consigne">Consigne</option>
                            <option value="ressource">Ressource</option>
                          </select>
                        </div>
                        <div class="flex gap-2">
                          <label class="flex-1 flex items-center justify-center gap-2 bg-white border-[1.5px] border-dashed border-[#141414] rounded-lg px-3 py-2 cursor-pointer hover:bg-[#FFF5CF] transition-colors">
                            <svg class="w-4 h-4 text-[#141414]" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                              <path stroke-linecap="round" stroke-linejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                            </svg>
                            <span class="text-xs font-medium text-[#141414] truncate max-w-[180px]">{{ newDocFile ? newDocFile.name : 'Choisir un fichier' }}</span>
                            <input type="file" class="hidden" @change="handleNewDocFile" />
                          </label>
                          <button type="button" @click="addPendingDocument" :disabled="!newDocFile" class="neo-btn neo-btn-ink px-4 py-2 text-xs">
                            + Ajouter
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Feedback d'erreur -->
                  <div v-if="formError" class="text-sm font-semibold text-[#9B2226] bg-[#FFE5DC] border-[1.5px] border-[#141414] p-3.5 rounded-lg flex items-center gap-2.5">
                    <svg class="w-5 h-5 shrink-0 text-[#E76F51]" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                    </svg>
                    <span>{{ formError }}</span>
                  </div>
                </div>

                <div class="bg-[#EFEAD9] px-6 py-4 border-t-[1.5px] border-[#141414] flex flex-row-reverse gap-3 shrink-0">
                  <button type="submit" :disabled="isSaving" class="neo-btn neo-btn-primary px-6 py-2.5 text-sm min-w-[130px]">
                    <span v-if="isSaving">Patientez...</span>
                    <span v-else>{{ isEditing ? 'Mettre à jour' : 'Sauvegarder' }}</span>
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
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import api from '../services/api';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'vue3-toastify';

const authStore = useAuthStore();
const route = useRoute();

const saes = ref([]);
const isLoading = ref(true);
const isProcessing = ref(false);

const searchQuery = ref('');
const selectedSemester = ref('');

const filteredSaes = computed(() => {
  return saes.value.filter(sae => {
    const matchQuery = sae.titre.toLowerCase().includes(searchQuery.value.trim().toLowerCase());
    const matchSemester = selectedSemester.value === '' || String(sae.semestre) === String(selectedSemester.value);
    return matchQuery && matchSemester;
  });
});

const showModal = ref(false);
const isEditing = ref(false);
const isSaving = ref(false);
const formError = ref('');
const editingId = ref(null);

const formData = ref({
  titre: '',
  description: '',
  semestre: 1,
  anneeUniversitaire: '2025-2026',
  dateEcheance: ''
});

// --- Gestion des documents en attente ---
const pendingDocuments = ref([]);
const newDocName = ref('');
const newDocType = ref('consigne');
const newDocFile = ref(null);

const handleNewDocFile = (event) => {
  const file = event.target.files[0];
  if (file) {
    newDocFile.value = file;
    if (!newDocName.value) {
      newDocName.value = file.name.split('.').slice(0, -1).join('.');
    }
  }
};

const addPendingDocument = () => {
  if (!newDocFile.value) return;
  pendingDocuments.value.push({
    nom: newDocName.value || newDocFile.value.name.split('.').slice(0, -1).join('.'),
    fichier: newDocFile.value,
    type: newDocType.value
  });
  newDocName.value = '';
  newDocFile.value = null;
  newDocType.value = 'consigne';
};

const removePendingDocument = (index) => {
  pendingDocuments.value.splice(index, 1);
};

// --- Gestion des membres ---
const allUsers = ref([]);
const selectedUserIds = ref([]);
const isLoadingUsers = ref(false);

const isAllSelected = computed(() => {
  return allUsers.value.length > 0 && selectedUserIds.value.length === allUsers.value.length;
});

const toggleSelectAll = () => {
  if (isAllSelected.value) {
    selectedUserIds.value = [];
  } else {
    selectedUserIds.value = allUsers.value.map(u => u.id);
  }
};

const usersClasse = (groupe) => {
  const index = groupe === 'A' ? 0 : groupe === 'B' ? 1 : 2;
  return allUsers.value.filter(u => u.role !== 'ROLE_ADMIN' && u.role !== 'ROLE_PROF' && (u.id % 3) === index);
};

const selectClasse = (groupe) => {
  const usersGroup = usersClasse(groupe);
  const ids = usersGroup.map(u => u.id);
  ids.forEach(id => {
    if (!selectedUserIds.value.includes(id)) {
      selectedUserIds.value.push(id);
    }
  });
};

const loadUsers = async () => {
  isLoadingUsers.value = true;
  try {
    const response = await api.get('/users');
    allUsers.value = response.data.data || response.data;
  } catch (error) {
    console.error('Erreur chargement utilisateurs:', error);
  } finally {
    isLoadingUsers.value = false;
  }
};

const fetchSaes = async () => {
  try {
    const response = await api.get('/sae');
    saes.value = response.data.data || response.data || [];
  } catch (error) {
    console.error('Erreur lors de la récupération des SAE:', error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  if (route.query.q) {
    searchQuery.value = route.query.q;
  }
  fetchSaes();
});

watch(() => route.query.q, (newQ) => {
  if (newQ !== undefined) {
    searchQuery.value = newQ;
  } else {
    searchQuery.value = '';
  }
});

const openCreateModal = async () => {
  isEditing.value = false;
  editingId.value = null;
  formError.value = '';
  selectedUserIds.value = [];
  pendingDocuments.value = [];
  newDocName.value = '';
  newDocFile.value = null;
  newDocType.value = 'consigne';
  formData.value = {
    titre: '',
    description: '',
    semestre: 1,
    anneeUniversitaire: '2025-2026',
    dateEcheance: ''
  };
  showModal.value = true;
  await loadUsers();
};

const openEditModal = async (sae) => {
  isEditing.value = true;
  editingId.value = sae.id;
  formError.value = '';
  pendingDocuments.value = [];
  newDocName.value = '';
  newDocFile.value = null;
  newDocType.value = 'consigne';

  let formattedDate = '';
  if (sae.dateEcheance) {
    formattedDate = new Date(sae.dateEcheance).toISOString().split('T')[0];
  }

  formData.value = {
    ...sae,
    dateEcheance: formattedDate
  };

  selectedUserIds.value = sae.users ? sae.users.map(u => u.id) : [];

  showModal.value = true;
  await loadUsers();
};

const closeModal = () => {
  showModal.value = false;
};

const submitForm = async () => {
  isSaving.value = true;
  formError.value = '';

  try {
    const payload = {
      titre: formData.value.titre,
      description: formData.value.description,
      semestre: Number(formData.value.semestre),
      anneeUniversitaire: formData.value.anneeUniversitaire,
      dateEcheance: new Date(formData.value.dateEcheance).toISOString(),
      userIds: selectedUserIds.value
    };

    let saeId;
    if (isEditing.value) {
      await api.put(`/sae/${editingId.value}`, payload);
      saeId = editingId.value;
      toast.success('SAE modifiée avec succès.');
    } else {
      const response = await api.post('/sae', payload);
      saeId = response.data.id;
      toast.success('SAE créée avec succès.');
    }

    if (pendingDocuments.value.length > 0 && saeId) {
      for (const doc of pendingDocuments.value) {
        const fd = new FormData();
        fd.append('nom', doc.nom);
        fd.append('type', doc.type);
        fd.append('fichier', doc.fichier);
        fd.append('saeId', saeId);
        try {
          await api.post('/documents', fd);
        } catch (docError) {
          console.error('Erreur upload document:', doc.nom, docError);
          toast.error(`Erreur lors de l'ajout du document "${doc.nom}"`);
        }
      }
      if (pendingDocuments.value.length > 0) {
        toast.success(`${pendingDocuments.value.length} document(s) ajouté(s).`);
      }
    }

    closeModal();
    isProcessing.value = true;
    await fetchSaes();
  } catch (error) {
    console.error('Erreur lors de la sauvegarde:', error);
    if (error.response && error.response.status === 403) {
      formError.value = "Vous n'avez pas les droits administrateur pour cette action.";
    } else {
      formError.value = "Une erreur est survenue. Vérifiez les champs ou la connexion au serveur.";
    }
  } finally {
    isSaving.value = false;
    isProcessing.value = false;
  }
};

const deleteSae = async (id) => {
  if (!confirm("Voulez-vous vraiment supprimer définitivement cette SAE ?")) return;
  isProcessing.value = true;
  try {
    await api.delete(`/sae/${id}`);
    saes.value = saes.value.filter(s => s.id !== id);
    toast.success('SAE supprimée avec succès.');
  } catch (error) {
    console.error('Erreur lors de la suppression:', error);
    if (error.response && error.response.status === 403) {
      toast.error("Vous n'avez pas les droits d'administration.");
    } else {
      toast.error("Une erreur serveur est survenue lors de la suppression.");
    }
  } finally {
    isProcessing.value = false;
  }
};
</script>
