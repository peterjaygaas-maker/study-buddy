<template>
  <v-app class="study-buddy-app">
    <!-- Navbar -->
    <v-app-bar app color="#4A90A4" elevate-on-scroll sticky style="z-index: 20">
      <v-toolbar-title>
        <div class="d-flex align-center">
          <v-icon size="28" color="white">mdi-book-open-page-variant</v-icon>
          <span
            class="font-weight-bold"
            style="color: white; margin-left: 10px; font-size: 1.2rem; letter-spacing: 1px;"
          >
            Study Buddy
          </span>
        </div>
      </v-toolbar-title>
      <v-spacer></v-spacer>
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

    <!-- Main Content -->
    <v-main class="main-content">
      <v-container>
        <!-- Page Header -->
        <v-row class="mb-6">
          <v-col cols="12" class="text-center">
            <h1 class="page-title">
              <v-icon color="#4A90A4" size="36" class="mr-2">mdi-account-group</v-icon>
              Browse Study Groups
            </h1>
            <p class="page-subtitle">Find the perfect study group to boost your learning</p>
          </v-col>
        </v-row>

        <!-- Filters -->
        <v-card class="filter-card pa-4 mb-6" elevation="2">
          <v-row dense align="center">
            <v-col cols="12" md="3">
              <v-text-field
                v-model="searchQuery"
                label="Search Study Groups"
                outlined
                clearable
                dense
                hide-details
                color="#4A90A4"
                prepend-inner-icon="mdi-magnify"
              ></v-text-field>
            </v-col>
            <v-col cols="12" md="2">
              <v-select
                v-model="prepTimeFilter"
                :items="prepTimeOptions"
                label="Meeting Time"
                outlined
                dense
                hide-details
                color="#4A90A4"
                prepend-inner-icon="mdi-clock"
              ></v-select>
            </v-col>
            <v-col cols="12" md="2">
              <v-select
                v-model="costFilter"
                :items="costOptions"
                label="Location"
                outlined
                dense
                hide-details
                color="#4A90A4"
                prepend-inner-icon="mdi-map-marker"
              ></v-select>
            </v-col>
            <v-col cols="12" md="2">
              <v-select
                v-model="ingredientsFilter"
                :items="ingredientsOptions"
                label="Topics Count"
                outlined
                dense
                hide-details
                color="#4A90A4"
                prepend-inner-icon="mdi-tag-multiple"
              ></v-select>
            </v-col>
            <v-col cols="12" md="2">
              <v-btn color="#4A90A4" dark block @click="resetFilters">
                <v-icon left>mdi-refresh</v-icon>
                Reset
              </v-btn>
            </v-col>
          </v-row>
        </v-card>

        <!-- Study Group Cards Section -->
        <v-row dense>
          <v-col
            v-for="studyGroup in filteredStudyGroups"
            :key="studyGroup.id"
            cols="12"
            md="6"
            lg="4"
          >
            <v-card class="study-group-card pa-4" elevation="4">
              <v-card-title class="card-header d-flex align-center">
                <v-avatar color="#4A90A4" size="40" class="mr-3">
                  <v-icon color="white">mdi-account</v-icon>
                </v-avatar>
                <div>
                  <span class="host-name">{{ studyGroup.userName }}</span>
                  <div class="host-label">Host</div>
                </div>
              </v-card-title>
              <v-divider class="my-2"></v-divider>
              <v-card-title class="group-title">{{ studyGroup.title }}</v-card-title>
              <v-card-subtitle class="group-description">{{ studyGroup.description }}</v-card-subtitle>
              <v-card-text>
                <div class="section-label"><v-icon small color="#4A90A4" class="mr-1">mdi-tag</v-icon>Topics:</div>
                <div class="topics-chips mb-3">
                  <v-chip small color="#e8f4f8" text-color="#4A90A4" class="mr-1 mb-1" v-for="(topic, index) in studyGroup.topics.slice(0, 4)" :key="index">
                    {{ topic }}
                  </v-chip>
                  <v-chip small color="#f0f0f0" v-if="studyGroup.topics.length > 4">+{{ studyGroup.topics.length - 4 }} more</v-chip>
                </div>
                <div class="section-label"><v-icon small color="#6B5B95" class="mr-1">mdi-clipboard-list</v-icon>Agenda:</div>
                <ol class="agenda-list">
                  <li v-for="(item, index) in studyGroup.agenda.slice(0, 3)" :key="index">
                    {{ item }}
                  </li>
                </ol>
                <div class="info-row mt-3">
                  <v-chip small outlined color="#4A90A4" class="mr-2">
                    <v-icon small left>mdi-clock</v-icon>
                    {{ studyGroup.meeting_time }}
                  </v-chip>
                  <v-chip small outlined color="#6B5B95">
                    <v-icon small left>mdi-map-marker</v-icon>
                    {{ studyGroup.location }}
                  </v-chip>
                </div>
              </v-card-text>
              <v-card-actions class="card-actions">
                <v-btn color="#4A90A4" dark @click="openModal(studyGroup)">
                  <v-icon left small>mdi-comment-multiple</v-icon>
                  Comments
                </v-btn>
                <v-btn color="#6B5B95" dark @click="openAddReviewModal(studyGroup)">
                  <v-icon left small>mdi-plus</v-icon>
                  Add
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-col>

          <!-- Modal for reviews -->
          <v-dialog v-model="isModalOpen" max-width="600px">
            <v-card>
              <v-card-title class="font-weight-bold">
                Reviews for {{ selectedStudyGroup?.title }}
              </v-card-title>
              <v-card-text>
                <v-row dense>
                  <v-col
                    v-for="review in selectedStudyGroup?.reviews || []"
                    :key="review.id"
                    cols="12"
                  >
                    <div class="mb-2">
                      <strong>{{ review.userName }}</strong>
                    </div>
                    <v-row>
                      <v-col cols="12"><strong>Type:</strong> {{ review.type }}</v-col>
                      <v-col cols="12"><strong>Tag:</strong> {{ review.tag_name }}</v-col>
                      <v-col cols="12" class="mt-2">
                        <strong>Comment:</strong> {{ review.comment_text }}
                      </v-col>
                      <v-btn color="red mx-3" dark small @click="deleteReview(review)">
                        Delete
                      </v-btn>
                    </v-row>
                    <v-divider class="mt-4"></v-divider>
                  </v-col>
                </v-row>
              </v-card-text>
              <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn text color="red" @click="isModalOpen = false">Close</v-btn>
              </v-card-actions>
            </v-card>
          </v-dialog>

          <!-- Modal for adding a review -->
          <v-dialog v-model="isAddReviewModalOpen" max-width="600px">
            <v-card>
              <v-card-title class="font-weight-bold">
                Add Review for {{ selectedStudyGroup?.title }}
              </v-card-title>
              <v-card-text>
                <v-form ref="addReviewForm" v-model="isFormValid">
                  <v-text-field
                    v-model="newReview.type"
                    :rules="[rules.required]"
                    label="Type"
                    outlined
                    dense
                  ></v-text-field>
                  <v-text-field
                    v-model="newReview.comment_text"
                    :rules="[rules.required]"
                    label="Comment"
                    outlined
                    dense
                  ></v-text-field>
                  <v-text-field
                    v-model="newReview.tag_name"
                    :rules="[rules.required]"
                    label="Tag"
                    outlined
                    dense
                  ></v-text-field>
                </v-form>
              </v-card-text>
              <v-card-actions>
                <v-btn color="green" text :disabled="!isFormValid" @click="submitReview">
                  Submit
                </v-btn>
                <v-spacer></v-spacer>
                <v-btn text color="red" @click="isAddReviewModalOpen = false">
                  Cancel
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-dialog>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import { supabase } from "@/supabase";
export default {
  name: "HomePage",
  data() {
    return {
      rules: {
        required: (value) => !!value || "This field is required.",
      },
      drawer: false,
      isModalOpen: false,
      isAddReviewModalOpen: false,
      selectedStudyGroup: null,
      newReview: { type: "", comment_text: "", tag_name: "" },
      studyGroups: [],
      searchQuery: "",
      prepTimeFilter: null,
      costFilter: null,
      ingredientsFilter: null,
      prepTimeOptions: ["Morning", "Afternoon", "Evening"],
      costOptions: ["Library", "Student Center", "Online"],
      ingredientsOptions: ["< 5 Topics", "5-10 Topics", "> 10 Topics"],
    };
  },

  computed: {
    filteredStudyGroups() {
      return this.studyGroups.filter((studyGroup) => {
        const matchesSearchQuery =
          this.searchQuery.trim() === "" ||
          studyGroup.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          studyGroup.description.toLowerCase().includes(this.searchQuery.toLowerCase());

        const matchesPrepTime =
          !this.prepTimeFilter ||
          studyGroup.meeting_time === this.prepTimeFilter;

        const matchesCost =
          !this.costFilter ||
          studyGroup.location === this.costFilter;

        const matchesIngredients =
          !this.ingredientsFilter ||
          (this.ingredientsFilter === "< 5 Topics" &&
            studyGroup.topics.length < 5) ||
          (this.ingredientsFilter === "5-10 Topics" &&
            studyGroup.topics.length >= 5 &&
            studyGroup.topics.length <= 10) ||
          (this.ingredientsFilter === "> 10 Topics" &&
            studyGroup.topics.length > 10);

        return matchesSearchQuery && matchesPrepTime && matchesCost && matchesIngredients;
      });
    },
  },

  mounted() {
    this.fetchStudyGroups();
  },

  methods: {
    resetFilters() {
      this.prepTimeFilter = "";
      this.costFilter = "";
      this.ingredientsFilter = "";
    },
    async deleteReview(review) {
      try {
        // Log review ID for debugging
        console.log("Deleting review with ID:", review.id);

        // Direct deletion query
        const { error: deleteError } = await supabase
          .from("user_ratings")
          .delete()
          .eq("id", review.id); // Match the primary key (id)

        if (deleteError) {
          console.error("Error deleting review:", deleteError);
          alert("Failed to delete review from database.");
        } else {
          // Update the local state after successful deletion
          this.selectedStudyGroup.reviews = this.selectedStudyGroup.reviews.filter(
            (r) => r.id !== review.id
          );
          alert("Review deleted successfully.");
        }
      } catch (err) {
        console.error("Error deleting review:", err.message);
        alert(err.message || "Failed to delete review.");
      }
    },
    async fetchStudyGroups() {
      try {
        // Fetch ALL study groups (not just the logged-in user's)
        const { data: studyGroups, error: studyGroupsError } = await supabase
          .from("study_groups")
          .select(
            `
        id,
        title,
        description,
        topics,
        agenda,
        meeting_time,
        location,
        users_info (fullname)
      `
          );
        if (studyGroupsError) throw studyGroupsError;

        // Map the data to include the user's name
        this.studyGroups = studyGroups.map((studyGroup) => ({
          ...studyGroup,
          userName: studyGroup.users_info ? studyGroup.users_info.fullname : "Unknown User",
        }));
      } catch (error) {
        console.error("Error fetching study groups:", error.message);
        alert("Failed to fetch study groups. Please try again.");
      }
    },
    openModal(studyGroup) {
      this.selectedStudyGroup = studyGroup;
      this.fetchReviews(studyGroup.id);
      this.isModalOpen = true;
    },

    async fetchReviews(studyGroupId) {
      try {
        const { data, error } = await supabase
          .from("user_ratings")
          .select(
            `
        id,
        created_at,
        ratings_id (
          type,
          comment_text,
          tag_name
        ),
        study_group_id (
          users_info (
            fullname
          )
        )
      `
          )
          .eq("study_group_id", studyGroupId);

        if (error) throw error;

        // Map the fetched data
        this.selectedStudyGroup.reviews = data.map((review) => ({
          id: review.id,
          created_at: review.created_at,
          type: review.ratings_id ? review.ratings_id.type : null,
          comment_text: review.ratings_id ? review.ratings_id.comment_text : null,
          tag_name: review.ratings_id ? review.ratings_id.tag_name : null,
          userName: review.study_group_id?.users_info?.fullname || "Unknown User",
        }));
      } catch (error) {
        console.error("Error fetching reviews:", error.message);
        alert("Failed to fetch reviews. Please try again.");
      }
    },
    openAddReviewModal(studyGroup) {
      this.selectedStudyGroup = studyGroup;
      this.isAddReviewModalOpen = true;
    },

    async submitReview() {
      if (this.$refs.addReviewForm.validate()) {
        try {
          const { data, error } = await supabase
            .from("ratings")
            .insert({
              type: this.newReview.type,
              comment_text: this.newReview.comment_text,
              tag_name: this.newReview.tag_name,
            })
            .select("id")
            .single();

          if (error) throw error;

          await supabase.from("user_ratings").insert({
            ratings_id: data.id,
            study_group_id: this.selectedStudyGroup.id,
          });
          alert("Added ratings successfully.");
          this.newReview = { type: "", comment_text: "", tag_name: "" };
          this.isAddReviewModalOpen = false;
          this.fetchReviews(this.selectedStudyGroup.id);
        } catch (error) {
          console.error("Error adding review:", error);
        }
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

.page-title {
  font-size: 2rem;
  font-weight: 700;
  color: #2C3E50;
}

.page-subtitle {
  color: #5D6D7E;
  font-size: 1rem;
}

.filter-card {
  border-radius: 16px;
  background: white;
}

.study-group-card {
  border-radius: 16px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
}

.study-group-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15) !important;
}

.card-header {
  padding-bottom: 0;
}

.host-name {
  font-weight: 600;
  color: #2C3E50;
  font-size: 1rem;
}

.host-label {
  font-size: 0.75rem;
  color: #5D6D7E;
}

.group-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: #2C3E50;
  padding-bottom: 0;
}

.group-description {
  color: #5D6D7E;
}

.section-label {
  font-weight: 600;
  color: #2C3E50;
  font-size: 0.9rem;
  margin-bottom: 4px;
}

.agenda-list {
  margin: 0;
  padding-left: 20px;
  color: #5D6D7E;
  font-size: 0.9rem;
}

.info-row {
  display: flex;
  flex-wrap: wrap;
}

.card-actions {
  padding-top: 16px;
  justify-content: space-between;
}
</style>
