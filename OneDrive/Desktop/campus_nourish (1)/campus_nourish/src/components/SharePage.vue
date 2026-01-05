<template>
  <v-app class="study-buddy-app">
    <!-- Navbar -->
    <v-app-bar app color="#4A90A4" elevate-on-scroll sticky style="z-index: 20">
      <v-toolbar-title>
        <div class="d-flex align-center">
          <v-icon size="28" color="white">mdi-book-open-page-variant</v-icon>
          <span
            class="font-weight-bold"
            style="
              color: white;
              margin-left: 10px;
              font-size: 1.2rem;
              white-space: normal;
              overflow: visible;
              letter-spacing: 1px;
            "
          >
            Study Buddy
          </span>
        </div>
      </v-toolbar-title>
      <v-spacer></v-spacer>

      <!-- Show buttons for larger screens -->
      <div class="d-none d-md-flex">
        <v-btn text color="white" to="/home">
          <v-icon left small>mdi-home</v-icon>Home
        </v-btn>
        <v-btn text color="white" to="/profile">
          <v-icon left small>mdi-account</v-icon>Profile
        </v-btn>
        <v-btn outlined color="white" class="ml-2" to="/share">
          <v-icon left small>mdi-plus</v-icon>Create Group
        </v-btn>
      </div>

      <!-- Hamburger menu for smaller screens -->
      <v-btn icon class="d-md-none" color="white" @click="drawer = !drawer">
        <v-icon>mdi-menu</v-icon>
      </v-btn>
    </v-app-bar>

    <!-- Sidebar Drawer -->
    <v-navigation-drawer v-model="drawer" app temporary color="#4A90A4" left>
      <v-list>
        <v-list-item to="/home" class="white--text">
          <v-list-item-title class="white--text">Home</v-list-item-title>
        </v-list-item>
        <v-list-item to="/profile" class="white--text">
          <v-list-item-title class="white--text">Profile</v-list-item-title>
        </v-list-item>
        <v-list-item to="/share" class="white--text">
          <v-list-item-title class="white--text">Create Group</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- Page Content -->
    <v-main class="main-content">
      <v-container>
        <!-- Page Header -->
        <v-row class="mb-6">
          <v-col cols="12" class="text-center">
            <div class="create-icon-wrapper mb-4">
              <v-icon size="48" color="white">mdi-account-group-outline</v-icon>
            </div>
            <h1 class="page-title">
              Create a Study Group
            </h1>
            <p class="page-subtitle">
              Host a study group and invite others to join!
            </p>
          </v-col>
        </v-row>

        <!-- Study Group Form Section -->
        <v-row justify="center">
          <v-col cols="12" md="8" lg="6">
            <v-card class="form-card pa-6" elevation="4">
              <v-form ref="studyGroupForm" v-model="isFormValid" @submit.prevent="addStudyGroup">
              <v-text-field
                label="Group Name"
                v-model="newStudyGroup.title"
                :rules="[rules.required]"
                outlined
                dense
                color="#4A90A4"
                prepend-inner-icon="mdi-pencil"
              ></v-text-field>

              <v-textarea
                label="Description"
                v-model="newStudyGroup.description"
                :rules="[rules.required]"
                outlined
                dense
                color="#4A90A4"
                prepend-inner-icon="mdi-text"
              ></v-textarea>

              <!-- Topics Section -->
              <div class="mb-4">
                <div class="section-label"><v-icon small color="#4A90A4" class="mr-1">mdi-tag</v-icon>Topics:</div>
                <v-row dense>
                  <v-col cols="10" lg="11">
                    <v-text-field
                      label="Enter topic"
                      v-model="newTopic"
                      outlined
                      dense
                      color="#4A90A4"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="2" lg="1">
                    <v-btn color="#4A90A4" dark :disabled="!newTopic" @click="addTopic">
                      <v-icon>mdi-plus</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>

                <div class="topics-chips">
                  <v-chip
                    v-for="(topic, index) in newStudyGroup.topics"
                    :key="index"
                    close
                    color="#e8f4f8"
                    text-color="#4A90A4"
                    class="mr-2 mb-2"
                    @click:close="removeTopic(index)"
                  >
                    {{ topic }}
                  </v-chip>
                </div>
              </div>

              <!-- Agenda Section -->
              <div class="mb-4">
                <div class="section-label"><v-icon small color="#6B5B95" class="mr-1">mdi-clipboard-list</v-icon>Agenda:</div>
                <v-row dense>
                  <v-col cols="10" lg="11">
                    <v-text-field
                      label="Enter agenda item"
                      v-model="newAgendaItem"
                      outlined
                      dense
                      color="#4A90A4"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="2" lg="1">
                    <v-btn color="#6B5B95" dark :disabled="!newAgendaItem" @click="addAgendaItem">
                      <v-icon>mdi-plus</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>

                <ol class="agenda-list">
                  <li v-for="(item, index) in newStudyGroup.agenda" :key="index">
                    {{ item }}
                    <v-icon
                      small
                      color="red"
                      class="ml-2 cursor-pointer"
                      @click="removeAgendaItem(index)"
                    >
                      mdi-close
                    </v-icon>
                  </li>
                </ol>
              </div>

              <v-select
                label="Meeting Time"
                v-model="newStudyGroup.meeting_time"
                :items="['Morning', 'Afternoon', 'Evening']"
                :rules="[rules.required]"
                outlined
                dense
                color="#4A90A4"
                prepend-inner-icon="mdi-clock"
              ></v-select>

              <v-select
                label="Location"
                v-model="newStudyGroup.location"
                :items="['Library', 'Student Center', 'Online']"
                :rules="[rules.required]"
                outlined
                dense
                color="#4A90A4"
                prepend-inner-icon="mdi-map-marker"
              ></v-select>

              <v-btn color="#4A90A4" dark type="submit" :disabled="!isFormValid" block large class="create-btn">
                <v-icon left>mdi-plus-circle</v-icon>
                Create Study Group
              </v-btn>
            </v-form>
          </v-card>
        </v-col>
      </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import { supabase } from "@/supabase"; // Adjust the import path as necessary

export default {
  name: "SharePage",
  data() {
    return {
      drawer: false,
      newStudyGroup: {
        title: "",
        description: "",
        topics: [],
        agenda: [],
        meeting_time: "",
        location: "",
      },
      newTopic: "",
      newAgendaItem: "",
      isFormValid: false, // Tracks form validity
      rules: {
        required: (value) => !!value || "This field is required.",
        maxLength: (max) => (value) =>
          value?.length <= max || `Max ${max} characters allowed.`,
      },
    };
  },
  methods: {
    addTopic() {
      if (this.newTopic.trim() !== "") {
        this.newStudyGroup.topics.push(this.newTopic.trim());
        this.newTopic = "";
      }
    },
    removeTopic(index) {
      this.newStudyGroup.topics.splice(index, 1);
    },
    addAgendaItem() {
      if (this.newAgendaItem.trim() !== "") {
        this.newStudyGroup.agenda.push(this.newAgendaItem.trim());
        this.newAgendaItem = "";
      }
    },
    removeAgendaItem(index) {
      this.newStudyGroup.agenda.splice(index, 1);
    },
    async addStudyGroup() {
      try {
        // Step 1: Check for cooldown in localStorage
        const cooldownKey = "createGroupCooldown";
        const lastAddedTimestamp = localStorage.getItem(cooldownKey);
        const currentTimestamp = Date.now();

        if (lastAddedTimestamp && currentTimestamp - lastAddedTimestamp < 60000) {
          const remainingTime = Math.ceil(
            (60000 - (currentTimestamp - lastAddedTimestamp)) / 1000
          );
          alert(`Please wait ${remainingTime} seconds before creating another group.`);
          return;
        }

        // Step 2: Get the logged-in user's ID from `auth.users`
        const { data: userData, error: userError } = await supabase.auth.getUser();
        if (userError) throw userError;

        const userId = userData.user.id;

        // Step 3: Fetch `users_info.id` associated with the current user
        const { data: userInfo, error: userInfoError } = await supabase
          .from("users_info")
          .select("id")
          .eq("user_id", userId)
          .single();

        if (userInfoError) throw userInfoError;

        const usersInfoId = userInfo.id;

        // Step 4: Insert the study group into the `study_groups` table with `users_info_id`
        const { error: studyGroupError } = await supabase.from("study_groups").insert([
          {
            title: this.newStudyGroup.title,
            description: this.newStudyGroup.description,
            topics: this.newStudyGroup.topics,
            agenda: this.newStudyGroup.agenda,
            meeting_time: this.newStudyGroup.meeting_time,
            location: this.newStudyGroup.location,
            users_info_id: usersInfoId, // Add `users_info_id` to the study group
          },
        ]);

        if (studyGroupError) throw studyGroupError;

        // Step 5: Reset the form
        this.newStudyGroup = {
          title: "",
          description: "",
          topics: [],
          agenda: [],
          meeting_time: "",
          location: "",
        };

        // Step 6: Set cooldown in localStorage
        localStorage.setItem(cooldownKey, Date.now());

        alert("Study Group created successfully!");
      } catch (error) {
        console.error("Error creating group:", error.message);
        alert("Failed to create group. Please try again.");
      }
    },
  },
};
</script>

<style scoped>
.study-buddy-app {
  background: linear-gradient(135deg, #f5f7fa 0%, #e8f4f8 100%);
}

.main-content {
  background: linear-gradient(135deg, #f5f7fa 0%, #e8f4f8 100%);
  min-height: 100vh;
}

.create-icon-wrapper {
  display: inline-block;
  padding: 20px;
  background: linear-gradient(135deg, #4A90A4 0%, #6B5B95 100%);
  border-radius: 50%;
}

.page-title {
  font-size: 2rem;
  font-weight: 700;
  color: #2C3E50;
}

.page-subtitle {
  color: #5D6D7E;
  font-size: 1rem;
}

.form-card {
  border-radius: 20px;
  background: white;
}

.section-label {
  font-weight: 600;
  color: #2C3E50;
  font-size: 0.95rem;
  margin-bottom: 8px;
}

.topics-chips {
  margin-top: 8px;
}

.agenda-list {
  margin: 8px 0;
  padding-left: 20px;
  color: #5D6D7E;
}

.create-btn {
  text-transform: none;
  font-weight: 600;
  font-size: 1rem;
  border-radius: 30px;
  margin-top: 16px;
}

.cursor-pointer {
  cursor: pointer;
}
</style>
