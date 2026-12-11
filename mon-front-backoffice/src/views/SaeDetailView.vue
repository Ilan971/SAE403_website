<template>
  <div class="space-y-7 relative pb-12">
    <!-- Header -->
    <div class="pb-6 border-b-[1.5px] border-[#141414]">
      <router-link
        :to="authStore.user?.role === 'ROLE_ADMIN' ? '/admin/sae' : '/teacher/sae'"
        class="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#524E46] hover:text-[#141414] mb-4 transition-colors"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Retour à la liste des SAE
      </router-link>

      <div class="flex flex-wrap items-center gap-3">
        <template v-if="!isLoading && sae">
          <h2 class="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#141414]">
            {{ sae.titre }}
          </h2>
          <span class="neo-badge bg-[#F4C430] text-[#141414]">
            Semestre {{ sae.semestre }}
          </span>
        </template>
        <span v-else-if="isLoading" class="h-9 bg-[#EFEAD9] rounded w-64 animate-pulse inline-block"></span>
      </div>
    </div>

    <!-- Interface Détaillée -->
    <div v-if="sae && !isLoading" class="space-y-7">
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <!-- Section Info Principale -->
        <div class="lg:col-span-2 space-y-6">
          <div class="neo-card-sm overflow-hidden relative bg-white">
            <div v-if="isProcessing" class="absolute inset-0 bg-[#F6F3EA]/80 z-10 flex items-center justify-center">
              <span class="neo-badge bg-[#F4C430] text-[#141414]">TRAITEMENT...</span>
            </div>

            <div class="px-6 py-4 bg-[#EFEAD9] border-b-[1.5px] border-[#141414] flex items-center gap-2">
              <svg class="h-4 w-4 text-[#141414]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 class="font-display text-base font-bold text-[#141414]">Description du projet</h3>
            </div>
            <div class="p-6 whitespace-pre-wrap leading-relaxed text-sm text-[#524E46]">
              {{ sae.description || 'Aucune description fournie.' }}
            </div>
          </div>

          <!-- Documents de référence (Consignes / Ressources) -->
          <div class="neo-card-sm overflow-hidden relative bg-white">
            <div v-if="isProcessing" class="absolute inset-0 bg-[#F6F3EA]/70 z-10"></div>

            <div class="px-6 py-4 bg-[#EFEAD9] border-b-[1.5px] border-[#141414] flex items-center justify-between gap-3">
              <div class="flex items-center gap-2">
                <svg class="h-4 w-4 text-[#141414]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                <h3 class="font-display text-base font-bold text-[#141414]">Documents de référence</h3>
              </div>
              <button @click="openDocModal" class="neo-btn neo-btn-primary px-3.5 py-1.5 text-xs">
                + Ajouter
              </button>
            </div>

            <ul v-if="referenceDocs.length > 0" class="divide-y divide-[#DCD5C4]">
              <li v-for="doc in referenceDocs" :key="doc.id" class="px-6 py-4 flex items-center justify-between gap-4 hover:bg-[#FFFDF7] transition-colors">
                <div class="flex items-center gap-3.5 min-w-0">
                  <div
                    class="shrink-0 h-10 w-10 rounded-lg border-[1.5px] border-[#141414] flex items-center justify-center"
                    :class="doc.type === 'consigne' ? 'bg-[#EDE9FE] text-[#4C1D95]' : 'bg-[#D8F3DC] text-[#1B4332]'"
                  >
                    <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div class="min-w-0">
                    <p class="text-sm font-bold text-[#141414] truncate">{{ doc.nom }}</p>
                    <span
                      class="neo-badge mt-1"
                      :class="{
                        'bg-[#EDE9FE] text-[#4C1D95]': doc.type === 'consigne',
                        'bg-[#D8F3DC] text-[#1B4332]': doc.type === 'ressource',
                        'bg-[#DBEAFE] text-[#1E3A8A]': doc.type === 'rendu'
                      }"
                    >
                      {{ doc.type }}
                    </span>
                  </div>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  <a :href="doc.cheminFichier" target="_blank" class="neo-btn neo-btn-ghost px-3 py-1.5 text-xs" title="Ouvrir">
                    Ouvrir ↗
                  </a>
                  <button @click="deleteDocument(doc.id)" class="p-2 rounded-lg border-[1.5px] border-[#141414] bg-white hover:bg-[#FFE5DC] text-[#9B2226] cursor-pointer" title="Supprimer">
                    <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </li>
            </ul>
            <div v-else class="px-6 py-10 text-center">
              <p class="text-sm text-[#524E46] font-medium">Aucun document associé.</p>
            </div>
          </div>
        </div>

        <!-- Métadonnées & Membres -->
        <div class="space-y-6">
          <div class="neo-card-sm overflow-hidden bg-white">
            <div class="px-6 py-4 bg-[#EFEAD9] border-b-[1.5px] border-[#141414] flex items-center gap-2">
              <svg class="h-4 w-4 text-[#141414]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <h3 class="font-display text-base font-bold text-[#141414]">Infos clés</h3>
            </div>
            <div class="p-5 space-y-4">
              <div>
                <span class="block font-mono text-[11px] font-semibold text-[#524E46] uppercase tracking-wider mb-1.5">Année universitaire</span>
                <span class="inline-block font-mono font-bold px-3 py-1.5 rounded-lg text-sm bg-[#F6F3EA] border-[1.5px] border-[#141414] text-[#141414]">
                  {{ sae.anneeUniversitaire }}
                </span>
              </div>
              <div class="pt-4 border-t border-[#DCD5C4]">
                <span class="block font-mono text-[11px] font-semibold text-[#524E46] uppercase tracking-wider mb-1.5">Date d'échéance</span>
                <span class="inline-flex items-center gap-2 font-mono font-bold px-3 py-1.5 rounded-lg text-sm bg-[#FFF5CF] border-[1.5px] border-[#141414] text-[#141414]">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {{ sae.dateEcheance ? new Date(sae.dateEcheance).toLocaleDateString('fr-FR') : 'Non définie' }}
                </span>
              </div>
            </div>
          </div>

          <div class="neo-card-sm overflow-hidden relative bg-white">
            <div v-if="isProcessingMembers" class="absolute inset-0 bg-[#F6F3EA]/70 z-10"></div>

            <div class="px-6 py-4 bg-[#EFEAD9] border-b-[1.5px] border-[#141414] flex items-center justify-between">
              <div class="flex items-center gap-2">
                <svg class="h-4 w-4 text-[#141414]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <h3 class="font-display text-base font-bold text-[#141414]">Membres</h3>
              </div>
              <span class="font-mono text-xs font-semibold text-[#524E46]">{{ sae.users?.length || 0 }}</span>
            </div>

            <ul v-if="sae.users && sae.users.length > 0" class="divide-y divide-[#DCD5C4] max-h-72 overflow-y-auto">
              <li v-for="user in sae.users" :key="user.id" class="px-5 py-3 flex items-center gap-3 hover:bg-[#FFFDF7]">
                <div class="shrink-0 h-8 w-8 rounded-md bg-[#F6F3EA] border border-[#141414] flex items-center justify-center font-mono font-bold text-xs uppercase text-[#141414]">
                  {{ user.prenom?.charAt(0) }}{{ user.nom?.charAt(0) }}
                </div>
                <div class="min-w-0">
                  <p class="text-sm font-bold text-[#141414] truncate">{{ user.prenom }} {{ user.nom }}</p>
                  <p class="font-mono text-[10px] font-semibold text-[#524E46] uppercase">
                    {{ user.role === 'ROLE_ADMIN' ? 'Administrateur' : (user.role === 'ROLE_PROF' ? 'Enseignant' : 'Étudiant') }}
                  </p>
                </div>
              </li>
            </ul>
            <div v-else class="px-6 py-8 text-center">
              <p class="text-sm text-[#524E46]">Aucun membre.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Section Notation / Rendu des Étudiants -->
      <section id="grading" class="neo-card-flat overflow-hidden relative bg-white">
        <div v-if="isProcessingNotes" class="absolute inset-0 bg-[#F6F3EA]/70 z-10"></div>

        <div class="px-6 py-4 bg-[#EFEAD9] border-b-[1.5px] border-[#141414] flex items-center justify-between gap-3">
          <div class="flex items-center gap-2">
            <svg class="h-4 w-4 text-[#141414]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
            <h3 class="font-display text-base font-bold text-[#141414]">Évaluation des étudiants</h3>
          </div>
          <span v-if="studentUsers.length > 0" class="neo-badge bg-[#D8F3DC] text-[#1B4332]">
            {{ notedCount }}/{{ studentUsers.length }} notés
          </span>
        </div>

        <div v-if="studentUsers.length > 0" class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-[#F6F3EA] text-[#524E46] font-mono text-[11px] font-semibold uppercase tracking-wider border-b-[1.5px] border-[#141414]">
                <th class="py-3.5 px-5">Étudiant</th>
                <th class="py-3.5 px-5">Fichier déposé</th>
                <th class="py-3.5 px-5 w-28">Note /20</th>
                <th class="py-3.5 px-5">Date notation</th>
                <th class="py-3.5 px-5">Commentaire</th>
                <th class="py-3.5 px-5 w-32 text-right">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#DCD5C4]">
              <tr v-for="student in studentUsers" :key="'note_' + student.id" class="hover:bg-[#FFFDF7] transition-colors">
                <template v-if="gradeInputs[student.id]">
                  <td class="py-4 px-5">
                    <div class="flex items-center gap-3">
                      <div class="shrink-0 h-8 w-8 rounded-md bg-[#FFE5DC] border border-[#141414] flex items-center justify-center font-mono font-bold text-xs text-[#141414]">
                        {{ student.prenom?.charAt(0) }}{{ student.nom?.charAt(0) }}
                      </div>
                      <div>
                        <p class="text-sm font-bold text-[#141414]">{{ student.prenom }} {{ student.nom }}</p>
                        <p class="font-mono text-[11px] text-[#524E46]">{{ student.email }}</p>
                      </div>
                    </div>
                  </td>
                  <td class="py-4 px-5">
                    <a
                      v-if="getStudentSubmission(student.id)"
                      :href="getStudentSubmission(student.id).cheminFichier"
                      target="_blank"
                      class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-[#DBEAFE] text-[#1E3A8A] border border-[#141414] hover:bg-[#BFDBFE] transition-colors"
                    >
                      <svg class="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                      <span class="max-w-[130px] truncate">{{ getStudentSubmission(student.id).nom }}</span>
                    </a>
                    <span v-else class="font-mono text-[11px] text-[#787268] italic">Aucun dépôt</span>
                  </td>
                  <td class="py-4 px-5">
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      max="20"
                      v-model="gradeInputs[student.id].valeur"
                      class="neo-input w-20 py-2 px-2.5 text-sm text-center font-mono font-bold tabular-nums"
                      placeholder="—"
                    />
                  </td>
                  <td class="py-4 px-5">
                    <input
                      type="date"
                      v-model="gradeInputs[student.id].dateNotation"
                      class="neo-input w-36 py-2 px-2.5 text-xs font-mono"
                    />
                  </td>
                  <td class="py-4 px-5">
                    <input
                      type="text"
                      v-model="gradeInputs[student.id].commentaire"
                      class="neo-input w-full min-w-[160px] py-2 px-3 text-xs"
                      placeholder="Commentaire..."
                    />
                  </td>
                  <td class="py-4 px-5 text-right">
                    <button
                      @click="saveGrade(student.id)"
                      :disabled="isSavingGrade === student.id"
                      class="neo-btn px-4 py-2 text-xs"
                      :class="getExistingNote(student.id) ? 'neo-btn-ghost bg-[#D8F3DC] text-[#1B4332]' : 'neo-btn-sage'"
                    >
                      {{ isSavingGrade === student.id ? '...' : (getExistingNote(student.id) ? 'Enregistré ✓' : 'Valider') }}
                    </button>
                  </td>
                </template>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-else class="px-6 py-14 text-center">
          <p class="text-sm text-[#524E46] font-medium">Aucun étudiant assigné à ce projet.</p>
        </div>
      </section>
    </div>

    <!-- Empty/Error State -->
    <div v-if="!isLoading && !sae" class="neo-card-flat max-w-xl mx-auto p-12 text-center bg-white">
      <div class="w-12 h-12 mx-auto rounded-lg bg-[#FFE5DC] border-[1.5px] border-[#141414] flex items-center justify-center mb-4">
        <svg class="w-6 h-6 text-[#9B2226]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <h3 class="font-display text-xl font-bold text-[#141414] mb-1.5">SAE Introuvable</h3>
      <p class="text-sm text-[#524E46]">Cette ressource n'existe plus ou vous n'avez pas les droits pour y accéder.</p>
    </div>

    <!-- Modal Documents -->
    <Teleport to="body">
      <div v-if="showDocModal" class="relative z-[100]" aria-labelledby="modal-title" role="dialog" aria-modal="true">
        <div class="fixed inset-0 bg-[#141414]/50 transition-opacity"></div>
        <div class="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div class="flex min-h-full items-center justify-center p-4 text-center">
            <div class="neo-card overflow-hidden text-left w-full max-w-md flex flex-col bg-white">
              <div class="bg-[#EFEAD9] px-6 py-4 border-b-[1.5px] border-[#141414] flex justify-between items-center">
                <h3 class="font-display text-base font-bold text-[#141414]">Ajouter un document</h3>
                <button @click="closeDocModal" class="w-8 h-8 rounded-lg border-[1.5px] border-[#141414] bg-white hover:bg-[#F6F3EA] flex items-center justify-center text-[#141414] cursor-pointer">
                  <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                  </svg>
                </button>
              </div>
              <form @submit.prevent="submitDocForm" class="p-6 space-y-4">
                <div>
                  <label class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">Nom du document</label>
                  <input type="text" v-model="docFormData.nom" required class="neo-input w-full py-2.5 px-3.5 text-sm" placeholder="ex: Cahier des charges" />
                </div>
                <div>
                  <label class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">Fichier</label>
                  <label class="flex flex-col items-center justify-center w-full h-28 bg-[#F6F3EA] border-[1.5px] border-dashed border-[#141414] rounded-xl cursor-pointer hover:bg-[#FFF5CF] transition-colors">
                    <div class="flex flex-col items-center justify-center p-4">
                      <svg class="w-7 h-7 mb-1.5 text-[#141414]" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                      <p class="text-xs font-semibold text-[#141414] truncate max-w-[220px]">{{ docFormData.fichier ? docFormData.fichier.name : 'Choisir un fichier' }}</p>
                    </div>
                    <input type="file" class="hidden" @change="handleFileUpload" />
                  </label>
                </div>
                <div>
                  <label class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">Type</label>
                  <select v-model="docFormData.type" required class="neo-input w-full py-2.5 px-3.5 text-sm font-semibold">
                    <option value="consigne">Consigne</option>
                    <option value="ressource">Ressource</option>
                  </select>
                </div>
                <div v-if="docFormError" class="p-3 bg-[#FFE5DC] border-[1.5px] border-[#141414] rounded-lg text-xs font-semibold text-[#9B2226]">
                  {{ docFormError }}
                </div>
                <div class="pt-2 flex gap-3">
                  <button type="submit" :disabled="isSavingDoc" class="neo-btn neo-btn-sage flex-1 py-2.5 text-sm">
                    {{ isSavingDoc ? 'Chargement...' : 'Ajouter' }}
                  </button>
                  <button type="button" @click="closeDocModal" class="neo-btn neo-btn-ghost flex-1 py-2.5 text-sm">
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
import { ref, computed, onMounted, reactive, watch } from 'vue';
import { useRoute } from 'vue-router';
import api from '../services/api';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'vue3-toastify';

const route = useRoute();
const authStore = useAuthStore();

const sae = ref(null);
const isLoading = ref(true);
const isProcessing = ref(false);
const isProcessingMembers = ref(false);

// -- Gestion des Notes --
const notes = ref([]);
const isProcessingNotes = ref(false);
const isSavingGrade = ref(null);
const gradeInputs = reactive({});

const studentUsers = computed(() => {
  if (!sae.value || !sae.value.users) return [];
  return sae.value.users.filter(u => u.role === 'ROLE_USER');
});

const referenceDocs = computed(() => {
  if (!sae.value || !sae.value.documents) return [];
  return sae.value.documents.filter(doc => doc.type !== 'rendu');
});

const notedCount = computed(() => notes.value.length);

const getExistingNote = (userId) => notes.value.find(n => n.etudiantId === userId);

const getStudentSubmission = (userId) => {
  if (!sae.value || !sae.value.documents) return null;
  return sae.value.documents.find(doc => doc.userId === userId && doc.type === 'rendu');
};

const fetchNotes = async () => {
  try {
    const response = await api.get(`/notes/sae/${route.params.id}`);
    notes.value = response.data;

    studentUsers.value.forEach(student => {
      const existing = getExistingNote(student.id);
      if (existing) {
        gradeInputs[student.id] = {
          valeur: existing.valeur,
          commentaire: existing.commentaire || '',
          dateNotation: new Date(existing.dateNotation).toISOString().split('T')[0]
        };
      }
    });
  } catch (error) {
    console.error('Erreur notes:', error);
  }
};

const saveGrade = async (studentId) => {
  const input = gradeInputs[studentId];
  if (!input || input.valeur === null || input.valeur === '') {
    toast.error("Veuillez saisir une note.");
    return;
  }

  isSavingGrade.value = studentId;
  try {
    await api.post('/notes', {
      saeId: route.params.id,
      etudiantId: studentId,
      valeur: input.valeur,
      commentaire: input.commentaire || '',
      dateNotation: input.dateNotation
    });
    toast.success("Note enregistrée !");
    await fetchNotes();
  } catch (error) {
    toast.error("Erreur lors de l'enregistrement.");
  } finally {
    isSavingGrade.value = null;
  }
};

const loadSaeData = async () => {
  isLoading.value = true;
  try {
    const saeId = route.params.id;
    if (!saeId) return;

    const response = await api.get(`/sae/${saeId}`);
    const data = response.data.data || response.data;
    sae.value = data;

    if (data.users) {
      data.users.forEach(u => {
        if (u.role === 'ROLE_USER') {
          gradeInputs[u.id] = {
            valeur: null,
            commentaire: '',
            dateNotation: new Date().toISOString().split('T')[0]
          };
        }
      });
    }

    await fetchNotes();
  } catch (error) {
    console.error('Erreur chargement SAE:', error);
    sae.value = null;
  } finally {
    isLoading.value = false;
  }
};

watch(() => route.params.id, (newId) => {
  if (newId) loadSaeData();
});

onMounted(loadSaeData);

const showDocModal = ref(false);
const isSavingDoc = ref(false);
const docFormError = ref('');
const docFormData = ref({ nom: '', fichier: null, type: 'consigne' });

const handleFileUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    docFormData.value.fichier = file;
    if (!docFormData.value.nom) {
      docFormData.value.nom = file.name.split('.').slice(0, -1).join('.');
    }
  }
};

const openDocModal = () => {
  docFormError.value = '';
  docFormData.value = { nom: '', fichier: null, type: 'consigne' };
  showDocModal.value = true;
};
const closeDocModal = () => showDocModal.value = false;

const submitDocForm = async () => {
  if (!docFormData.value.fichier) {
    docFormError.value = "Fichier requis.";
    return;
  }
  isSavingDoc.value = true;
  try {
    const fd = new FormData();
    fd.append('nom', docFormData.value.nom);
    fd.append('type', docFormData.value.type);
    fd.append('fichier', docFormData.value.fichier);
    fd.append('saeId', route.params.id);
    await api.post('/documents', fd);
    closeDocModal();
    isProcessing.value = true;
    await loadSaeData();
  } catch (error) {
    docFormError.value = "Erreur d'importation.";
  } finally {
    isSavingDoc.value = false;
    isProcessing.value = false;
  }
};

const deleteDocument = async (id) => {
  if (!confirm("Supprimer ce document ?")) return;
  isProcessing.value = true;
  try {
    await api.delete(`/documents/${id}`);
    await loadSaeData();
  } catch (error) {
    alert("Erreur lors de la suppression.");
  } finally {
    isProcessing.value = false;
  }
};
</script>
