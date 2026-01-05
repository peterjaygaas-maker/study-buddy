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
      <!-- Hamburger menu for mobile view -->
      <v-btn icon @click="drawer = !drawer" class="d-lg-none" color="white">
        <v-icon>mdi-menu</v-icon>
      </v-btn>

      <!-- Desktop Navigation Buttons -->
      <v-btn text color="white" to="/" class="d-none d-lg-flex">Home</v-btn>
      <v-btn text color="white" to="/about" class="d-none d-lg-flex">About</v-btn>
      <v-btn text color="white" to="/login" class="d-none d-lg-flex">Login</v-btn>
      <v-btn outlined color="white" to="/register" class="d-none d-lg-flex ml-2">Sign Up</v-btn>
    </v-app-bar>

    <!-- Sidebar Navigation -->
    <v-navigation-drawer app v-model="drawer" class="d-lg-none" color="#4A90A4">
      <v-list>
        <v-list-item link to="/" class="white--text">
          <v-list-item-title class="white--text">Home</v-list-item-title>
        </v-list-item>
        <v-list-item link to="/about" class="white--text">
          <v-list-item-title class="white--text">About</v-list-item-title>
        </v-list-item>
        <v-list-item link to="/login" class="white--text">
          <v-list-item-title class="white--text">Login</v-list-item-title>
        </v-list-item>
        <v-list-item link to="/register" class="white--text">
          <v-list-item-title class="white--text">Sign Up</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-main class="main-content">
      <v-container class="d-flex align-center justify-center min-vh-100">
        <v-row>
          <v-col cols="12" class="text-center mb-5">
            <!-- Logo and Title -->
            <div class="register-icon-wrapper mb-4">
              <v-icon size="48" color="white">mdi-account-plus</v-icon>
            </div>
            <h1 class="text-h4 font-weight-bold page-title">
              Join Study Buddy
            </h1>
            <p class="page-subtitle">Create your account and start collaborating today!</p>
          </v-col>

          <v-row class="d-flex justify-center align-center">
            <v-col cols="12" sm="8" md="6" lg="4">
              <v-card
                class="py-6 px-4 mx-auto register-card"
                elevation="8"
              >
                <v-card-title
                  class="text-h5 d-flex justify-center card-title"
                >
                  <v-icon color="#4A90A4" class="mr-2">mdi-account-circle</v-icon>
                  Register
                </v-card-title>

                <v-card-text>
                  <v-form @submit.prevent="register">
                    <v-text-field
                      v-model="email"
                      label="Email"
                      type="email"
                      required
                      outlined
                      color="#4A90A4"
                      prepend-inner-icon="mdi-email"
                    ></v-text-field>
                    <v-text-field
                      v-model="username"
                      label="Full Name"
                      required
                      outlined
                      color="#4A90A4"
                      prepend-inner-icon="mdi-account"
                    ></v-text-field>
                    <v-text-field
                      v-model="phone_number"
                      label="Phone Number"
                      type="tel"
                      required
                      outlined
                      color="#4A90A4"
                      prepend-inner-icon="mdi-phone"
                    ></v-text-field>
                    <v-text-field
                      v-model="password"
                      label="Password"
                      type="password"
                      required
                      outlined
                      color="#4A90A4"
                      prepend-inner-icon="mdi-lock"
                    ></v-text-field>
                    <v-text-field
                      v-model="confirmPassword"
                      label="Confirm Password"
                      type="password"
                      required
                      outlined
                      color="#4A90A4"
                      prepend-inner-icon="mdi-lock-check"
                    ></v-text-field>

                    <v-btn type="submit" color="#4A90A4" block rounded dark class="register-btn">
                      <v-icon left>mdi-account-plus</v-icon>
                      Create Account
                    </v-btn>
                  </v-form>
                  <div class="text-center mt-6">
                    <p class="login-text">Already have an account?</p>
                    <v-btn text color="#4A90A4" to="/login">
                      <v-icon left small>mdi-login</v-icon>
                      Login Here
                    </v-btn>
                  </div>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import { supabase } from "@/supabase";

export default {
  name: "RegisterPage",
  data() {
    return {
      drawer: false, // Controls the visibility of the sidebar
      email: "",
      username: "", // Now labeled as "Full Name" in the form
      phone_number: "",
      password: "",
      confirmPassword: "",
    };
  },
  methods: {
    async register() {
      if (this.password !== this.confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      try {
        // Step 1: Sign up the user in auth.users with metadata
        const { data, error } = await supabase.auth.signUp({
          email: this.email,
          password: this.password,
          options: {
            data: {
              fullname: this.username,
              phone_number: this.phone_number,
            },
          },
        });

        if (error) {
          console.error("Supabase signup error:", error);
          throw error;
        }

        console.log("Signup response:", data);

        // Note: The database trigger will handle creating the users_info row automatically.

        alert("Registration successful! Please check your email for verification if enabled.");

        // Redirect to login page
        this.$router.push("/login");
      } catch (error) {
        console.error("Full error details:", error);
        alert("Registration failed: " + (error.message || error.error_description || "Unknown error"));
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

.register-icon-wrapper {
  display: inline-block;
  padding: 16px;
  background: linear-gradient(135deg, #4A90A4 0%, #6B5B95 100%);
  border-radius: 50%;
}

.page-title {
  color: #2C3E50;
  font-size: 2rem;
}

.page-subtitle {
  color: #5D6D7E;
  font-size: 1rem;
  margin-top: 8px;
}

.register-card {
  border-radius: 20px;
  background-color: #ffffff;
}

.card-title {
  color: #2C3E50;
  font-weight: 700;
}

.register-btn {
  text-transform: none;
  font-weight: 600;
  font-size: 1rem;
  padding: 12px;
}

.login-text {
  color: #5D6D7E;
  margin-bottom: 4px;
}
</style>
