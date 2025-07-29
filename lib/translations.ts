import { JSX } from "react"

export type Locale = "en" | "fr"

export interface Translations {
  language:
  {
    franc : string
    eng : string
  }
  common: {
    loading: string
    error: string
    success: string
    cancel: string
    save: string
    delete: string
    edit: string
    back: string
    next: string
    previous: string
    search: string
    filter: string
    filters: string
    clear: string
    clearAll: string
    apply: string
    applyFilters: string
    submit: string
    continue: string
    confirm: string
    welcome: string
    hello: string
    goodbye: string
    yes: string
    no: string
    email: string
    password: string
    name: string
    firstName: string
    lastName: string
    phone: string
    company: string
    country: string
    industry: string
    language: string
    date: string
    activeFilters: string
    notSpecified: string
    loadingCountries: string
    loadingIndustries: string
    prefix: string
    phoneNumber: string
    selectCountry: string
    selectIndustry: string
  }
  auth: {
    signIn: {
      title: string
      description: string
      email: string
      password: string
      button: string
      forgotPassword: string
      noAccount: string
      signUp: string
      error: string
      success: string
    }
    signUp: {
      title: string
      description: string
      firstName: string
      lastName: string
      email: string
      password: string
      confirmPassword: string
      button: string
      alreadyHaveAccount: string
      signIn: string
      error: string
      success: string
      terms: string
      acceptTerms: string
      jobTitle: string
      passwordMatchError : string
      requiredFieldsError : string
      passwordFixError : string
      accountCreationError : string 
      signUpError : string
    }
    forgotPassword: {
      title: string
      description: string
      email: string
      button: string
      backToSignIn: string
      error: string
      success: string
    }
    resetPassword: {
      title: string
      description: string
      password: string
      confirmPassword: string
      button: string
      error: string
      success: string
      backToSignIn: string
      strength: string
    }
    signOut: string
    company: string
    country: string
    industry: string
    jobTitle: string
    phone: string
    phoneNumber: string
    prefix: string
    selectCountry: string
    selectIndustry: string
  }
  navigation: {
    home: string
    webinars: string
    categories: string
    profile: string
    signIn: string
    signUp: string
    dashboard: string
    myWebinars: string
  }
  hero: {
    title: string
    subtitle: string
    cta: string
    stats: {
      webinars: string
      participants: string
      satisfaction: string
    }
  }
  webinars: {
    title: string
    description: string
    upcoming: string
    past: string
    today: string
    replays: string
    noWebinars: string
    register: string
    watch: string
    filters: {
      all: string
      category: string
      date: string
      level: string
      language: string
      search: string
    }
    levels: {
      beginner: string
      intermediate: string
      advanced: string
    }
    registration: {
      title: string
      forms: {
        firstName: string
        lastName: string
        email: string
        phone: string
        company: string
        industry: string
        questions: string
        typingPlaceholder: string
      }
      success: string
      error: string
    }
  }
  categories: {
    title: string
    description: string
    noCategories: string
    explore: string
  }
  profile: {
    title: string
    personalInfo: string
    personalInfoDescription: string
    companyInfo: string
    companyInfoDescription: string
    security: string
    completion: string
    updating: string
    signInRequired: string
    changePassword: string
    myWebinars: string
    settings: string
    form: {
      position(position: any, arg1: string, position1: string, arg3: JSX.Element): import("react").ReactNode
      firstName: string
      lastName: string
      email: string
      phone: string
      company: string
      country: string
      industry: string
      language: string
      save: string
      cancel: string
      job: string
    }
    password: {
      current: string
      new: string
      confirm: string
      change: string
      error: string
      success: string
    }
    webinars: {
      registered: string
      attended: string
      noWebinars: string
    }
  }
  newsletter: {
    title: string
    description: string
    email: string
    subscribe: string
    success: string
    error: string
  }
  footer: {
    description: string
    links: {
      about: string
      contact: string
      privacy: string
      terms: string
      help: string
    }
    social: {
      facebook: string
      twitter: string
      linkedin: string
      youtube: string
    }
    copyright: string
    
  }
  chat: {
    title: string;
    placeholder: string;
    send: string;
    thinking: string;
    error: string;
    authRequired: string;
    welcome: string;
    retry: string;
    clear: string;
    minimize: string;
    maximize: string;
    close: string;
    typing: string;
    online: string;
    offline: string;
}
speaker: {
    dashboard: {
      title: string;
      description: string;
      noAssignments: string;
      noAssignmentsDescription: string;
      liveStreaming: string;
      liveStreamingPlural: string;
      tabs: {
        current: string;
        upcoming: string;
        past: string;
      };
      noCurrentWebinars: string;
      noCurrentDescription: string;
      streamStatus: string;
      streamSettings: string;
      prepareStream: string;
      notReady: string;
      webinarCompleted: string;
    };
    stream: {
      configuration: string;
      configurationDescription: string;
      ingestServer: string;
      streamKey: string;
      streamKeyPrivate: string;
      show: string;
      hide: string;
      copied: string;
      copyFailed: string;
      copyManually: string;
      refreshStatus: string;
      downloadObs: string;
      done: string;
      live: string;
      offline: string;
      streaming: string;
      readyToStream: string;
      liveDescription: string;
      obsSetup: string;
      obsSteps: string[];
    };
  };
}

const translations: Record<Locale, Translations> = {
  en: {

      language:
  {
    franc : "Frensh",
    eng : "English",
  },
    common: {
      loading: "Loading...",
      error: "An error occurred",
      success: "Success",
      cancel: "Cancel",
      save: "Save",
      delete: "Delete",
      edit: "Edit",
      back: "Back",
      next: "Next",
      previous: "Previous",
      search: "Search",
      filter: "Filter",
      filters: "Filters",
      clear: "Clear",
      clearAll: "Clear all",
      apply: "Apply",
      applyFilters: "Apply Filters",
      submit: "Submit",
      continue: "Continue",
      confirm: "Confirm",
      welcome: "Welcome",
      hello: "Hello",
      goodbye: "Goodbye",
      yes: "Yes",
      no: "No",
      email: "Email",
      password: "Password",
      name: "Name",
      firstName: "First Name",
      lastName: "Last Name",
      phone: "Phone",
      company: "Company",
      country: "Country",
      industry: "Industry",
      language: "Language",
      date: "Date",
      activeFilters: "Active Filters",
      notSpecified: "Not specified",
      loadingCountries: "Loading countries...",
      loadingIndustries: "Loading industries...",
      prefix: "Prefix",
      phoneNumber: "Phone number",
      selectCountry: "Select country",
      selectIndustry: "Select industry",
    },
    auth: {
      signIn: {
        title: "Sign In",
        description: "Enter your credentials to access your account",
        email: "Email",
        password: "Password",
        button: "Sign In",
        forgotPassword: "Forgot your password?",
        noAccount: "Don't have an account?",
        signUp: "Sign up",
        error: "Invalid credentials",
        success: "Successfully signed in",
      },
      signUp: {
        title: "Create Account",
        description: "Create a new account to get started",
        firstName: "First Name",
        lastName: "Last Name",
        email: "Email",
        password: "Password",
        confirmPassword: "Confirm Password",
        button: "Create Account",
        alreadyHaveAccount: "Already have an account?",
        signIn: "Sign in",
        error: "Failed to create account",
        success: "Account created successfully",
        terms: "Terms and Conditions",
        acceptTerms: "I accept the terms and conditions",
        jobTitle: "Job",
        passwordMatchError: "Passwords do not match",
        requiredFieldsError : "Required Field",
        passwordFixError : "Fix password",
        accountCreationError : "Cannot create account",
        signUpError : "Error while Sign Up",
        
      },
      forgotPassword: {
        title: "Forgot Password",
        description: "Enter your email to receive reset instructions",
        email: "Email",
        button: "Send Reset Link",
        backToSignIn: "Back to Sign In",
        error: "Failed to send reset email",
        success: "Reset email sent successfully",
      },
      resetPassword: {
        title: "Reset Password",
        description: "Enter your new password",
        password: "New Password",
        confirmPassword: "Confirm New Password",
        button: "Reset Password",
        error: "Failed to reset password",
        success: "Password reset successfully",
        backToSignIn: "Back to SignIn",
        strength: "Password strength",
      },
      signOut: "Sign Out",
      company: "Company",
      country: "Country",
      industry: "Industry",
      jobTitle: "Job Title",
      phone: "Phone",
      phoneNumber: "Phone Number",
      prefix: "Prefix",
      selectCountry: "Select country",
      selectIndustry: "Select industry",
    },
    navigation: {
      home: "Home",
      webinars: "Webinars",
      categories: "Categories",
      profile: "Profile",
      signIn: "Sign In",
      signUp: "Sign Up",
      dashboard: "Dashboard",
      myWebinars: "My Webinars",
    },
    hero: {
      title: "Discover Amazing Webinars",
      subtitle: "Join thousands of professionals learning new skills",
      cta: "Browse Webinars",
      stats: {
        webinars: "Webinars",
        participants: "Participants",
        satisfaction: "Satisfaction",
      },
    },
    webinars: {
      title: "Webinars",
      description: "Discover our collection of webinars",
      upcoming: "Upcoming Webinars",
      past: "Past Webinars",
      today: "Today's Webinars",
      replays: "Recent Replays",
      noWebinars: "No webinars available",
      register: "Register",
      watch: "Watch",
      filters: {
        all: "All Categories",
        category: "Category",
        date: "Date",
        level: "Level",
        language: "Language",
        search: "Search webinars...",
      },
      levels: {
        beginner: "Beginner",
        intermediate: "Intermediate",
        advanced: "Advanced",
      },
      registration: {
        title: "Register for Webinar",
        forms: {
          firstName: "First Name",
          lastName: "Last Name",
          email: "Email",
          phone: "Phone",
          company: "Company",
          industry: "Industry",
          questions: "Questions or Comments",
          typingPlaceholder: "Enter your response",
        },
        success: "Registration successful",
        error: "Registration failed",
      },
    },
    categories: {
      title: "Categories",
      description: "Explore webinars by category",
      noCategories: "No categories available",
      explore: "Explore",
    },
    profile: {
      title: "Profile",
      personalInfo: "Personal Information",
      personalInfoDescription: "Update your personal information to help us personalize your experience",
      companyInfo: "Company Information",
      companyInfoDescription: "Tell us about your professional background to help us suggest relevant webinars",
      security: "Security",
      completion: "Profile Completion",
      updating: "Updating profile...",
      signInRequired: "Please sign in to view your profile",
      changePassword: "Change Password",
      myWebinars: "My Webinars",
      settings: "Settings",
      form: {
        firstName: "First Name",
        lastName: "Last Name",
        email: "Email",
        phone: "Phone",
        company: "Company",
        country: "Country",
        industry: "Industry",
        language: "Language",
        save: "Save Changes",
        cancel: "Cancel",
        job: "Job",
        position: function (position: any, arg1: string, position1: string, arg3: JSX.Element): import("react").ReactNode {
          throw new Error("Function not implemented.")
        }
      },
      password: {
        current: "Current Password",
        new: "New Password",
        confirm: "Confirm New Password",
        change: "Change Password",
        error: "Failed to change password",
        success: "Password changed successfully",
      },
      webinars: {
        registered: "Registered Webinars",
        attended: "Attended Webinars",
        noWebinars: "No webinars found",
      },
    },
    newsletter: {
      title: "Stay Updated",
      description: "Subscribe to our newsletter for the latest webinars",
      email: "Your email address",
      subscribe: "Subscribe",
      success: "Successfully subscribed",
      error: "Subscription failed",
    },
    footer: {
      description: "Your premier destination for professional webinars and online learning.",
      links: {
        about: "About Us",
        contact: "Contact",
        privacy: "Privacy Policy",
        terms: "Terms of Service",
        help: "Help",
      },
      social: {
        facebook: "Facebook",
        twitter: "Twitter",
        linkedin: "LinkedIn",
        youtube: "YouTube",
      },
      copyright: "© 2024 WebinarPlatform. All rights reserved.",
    },
    chat: {
      title: "Webinova Assistant",
      placeholder: "Type your message here...",
      send: "Send",
      thinking: "AI is thinking...",
      error: "Failed to send message",
      authRequired: "You must be logged in to use the chatbot",
      welcome: "Hello! I'm your AI assistant. How can I help you today?",
      retry: "Retry",
      clear: "Clear Chat",
      minimize: "Minimize",
      maximize: "Maximize",
      close: "Close Chat",
      typing: "Typing...",
      online: "Online",
      offline: "Offline",
    },
    speaker: {
    dashboard: {
      title: "Speaker Dashboard",
      description: "Manage your webinars and streaming configuration",
      noAssignments: "No Speaker Assignments",
      noAssignmentsDescription: "You haven't been assigned as a speaker for any webinars yet. Contact your administrator if you believe this is an error.",
      liveStreaming: "webinar streaming live",
      liveStreamingPlural: "webinars streaming live",
      tabs: {
        current: "Live & Ready",
        upcoming: "Upcoming",
        past: "Past"
      },
      noCurrentWebinars: "No webinars ready to stream right now",
      noCurrentDescription: "Webinars appear here 15 minutes before their scheduled start time",
      streamStatus: "Stream Status",
      streamSettings: "Stream Settings",
      prepareStream: "Prepare Stream",
      notReady: "Not Ready",
      webinarCompleted: "Webinar Completed"
    },
    stream: {
      configuration: "Stream Configuration",
      configurationDescription: "Configure your streaming software (OBS) with these settings for:",
      ingestServer: "Ingest Server URL",
      streamKey: "Stream Key",
      streamKeyPrivate: "Keep your stream key private. Anyone with this key can stream to your webinar.",
      show: "Show",
      hide: "Hide",
      copied: "Copied!",
      copyFailed: "Copy failed",
      copyManually: "Please copy the text manually",
      refreshStatus: "Refresh Status",
      downloadObs: "Download OBS",
      done: "Done",
      live: "LIVE",
      offline: "OFFLINE",
      streaming: "STREAMING",
      readyToStream: "READY TO STREAM",
      liveDescription: "Your stream is currently LIVE. Participants can now join and watch your webinar.",
      obsSetup: "OBS Studio Setup Instructions:",
      obsSteps: [
        "Open OBS Studio and go to File → Settings → Stream",
        "Set Service to \"Custom...\"",
        "Paste the Ingest Server URL in the \"Server\" field",
        "Paste the Stream Key in the \"Stream Key\" field",
        "Click OK to save settings",
        "Click Start Streaming when you're ready to go live"
      ]
    }
  },
  },
  fr: {
          language:
  {
    franc : "Français",
    eng : "Anglais",
  },
    common: {
      loading: "Chargement...",
      error: "Une erreur s'est produite",
      success: "Succès",
      cancel: "Annuler",
      save: "Sauvegarder",
      delete: "Supprimer",
      edit: "Modifier",
      back: "Retour",
      next: "Suivant",
      previous: "Précédent",
      search: "Rechercher",
      filter: "Filtrer",
      filters: "Filtres",
      clear: "Effacer",
      clearAll: "Tout effacer",
      apply: "Appliquer",
      applyFilters: "Appliquer les filtres",
      submit: "Soumettre",
      continue: "Continuer",
      confirm: "Confirmer",
      welcome: "Bienvenue",
      hello: "Bonjour",
      goodbye: "Au revoir",
      yes: "Oui",
      no: "Non",
      email: "Email",
      password: "Mot de passe",
      name: "Nom",
      firstName: "Prénom",
      lastName: "Nom de famille",
      phone: "Téléphone",
      company: "Entreprise",
      country: "Pays",
      industry: "Industrie",
      language: "Langue",
      date: "Date",
      activeFilters: "Filtres actifs",
      notSpecified: "Non spécifié",
      loadingCountries: "Chargement des pays...",
      loadingIndustries: "Chargement des industries...",
      prefix: "Préfixe",
      phoneNumber: "Numéro de téléphone",
      selectCountry: "Sélectionner un pays",
      selectIndustry: "Sélectionner une industrie",
    },
    auth: {
      signIn: {
        title: "Se connecter",
        description: "Entrez vos identifiants pour accéder à votre compte",
        email: "Email",
        password: "Mot de passe",
        button: "Se connecter",
        forgotPassword: "Mot de passe oublié ?",
        noAccount: "Pas de compte ?",
        signUp: "S'inscrire",
        error: "Identifiants invalides",
        success: "Connexion réussie",
      },
      signUp: {
        title: "Créer un compte",
        description: "Créez un nouveau compte pour commencer",
        firstName: "Prénom",
        lastName: "Nom de famille",
        email: "Email",
        password: "Mot de passe",
        confirmPassword: "Confirmer le mot de passe",
        button: "Créer le compte",
        alreadyHaveAccount: "Déjà un compte ?",
        signIn: "Se connecter",
        error: "Échec de la création du compte",
        success: "Compte créé avec succès",
        terms: "Conditions d'utilisation",
        acceptTerms: "J'accepte les conditions d'utilisation",
        jobTitle: "Profession",
        passwordMatchError: "Les mots de passe ne correspondent pas",
        requiredFieldsError : "Champs obligatoires",
        passwordFixError : "Corriger Mot de passe",
        accountCreationError : "Compte ne peut pas etre créer",
        signUpError : "Inscription échouée",
      },
      forgotPassword: {
        title: "Mot de passe oublié",
        description: "Entrez votre email pour recevoir les instructions de réinitialisation",
        email: "Email",
        button: "Envoyer le lien de réinitialisation",
        backToSignIn: "Retour à la connexion",
        error: "Échec de l'envoi de l'email de réinitialisation",
        success: "Email de réinitialisation envoyé avec succès",
      },
      resetPassword: {
        title: "Réinitialiser le mot de passe",
        description: "Entrez votre nouveau mot de passe",
        password: "Nouveau mot de passe",
        confirmPassword: "Confirmer le nouveau mot de passe",
        button: "Réinitialiser le mot de passe",
        error: "Échec de la réinitialisation du mot de passe",
        success: "Mot de passe réinitialisé avec succès",
        backToSignIn: "Retourner vers la page de connexion",
        strength:"Forces de Mot de passe"
      },
      signOut: "Se déconnecter",
      company: "Entreprise",
      country: "Pays",
      industry: "Industrie",
      jobTitle: "Poste",
      phone: "Téléphone",
      phoneNumber: "Numéro de téléphone",
      prefix: "Préfixe",
      selectCountry: "Sélectionner un pays",
      selectIndustry: "Sélectionner une industrie",
    },
    navigation: {
      home: "Accueil",
      webinars: "Webinaires",
      categories: "Catégories",
      profile: "Profil",
      signIn: "Se connecter",
      signUp: "S'inscrire",
      dashboard: "Tableau de bord",
      myWebinars: "Mes webinaires",
    },
    hero: {
      title: "Découvrez des webinaires incroyables",
      subtitle: "Rejoignez des milliers de professionnels qui apprennent de nouvelles compétences",
      cta: "Parcourir les webinaires",
      stats: {
        webinars: "Webinaires",
        participants: "Participants",
        satisfaction: "Satisfaction",
      },
    },
    webinars: {
      title: "Webinaires",
      description: "Découvrez notre collection de webinaires",
      upcoming: "Webinaires à venir",
      past: "Webinaires passés",
      today: "Webinaires d'aujourd'hui",
      replays: "Rediffusions récentes",
      noWebinars: "Aucun webinaire disponible",
      register: "S'inscrire",
      watch: "Regarder",
      filters: {
        all: "Toutes les catégories",
        category: "Catégorie",
        date: "Date",
        level: "Niveau",
        language: "Langue",
        search: "Rechercher des webinaires...",
      },
      levels: {
        beginner: "Débutant",
        intermediate: "Intermédiaire",
        advanced: "Avancé",
      },
      registration: {
        title: "S'inscrire au webinaire",
        forms: {
          firstName: "Prénom",
          lastName: "Nom de famille",
          email: "Email",
          phone: "Téléphone",
          company: "Entreprise",
          industry: "Industrie",
          questions: "Questions ou commentaires",
          typingPlaceholder: "Entrer votre réponse",
        },
        success: "Inscription réussie",
        error: "Échec de l'inscription",
      },
    },
    categories: {
      title: "Catégories",
      description: "Explorez les webinaires par catégorie",
      noCategories: "Aucune catégorie disponible",
      explore: "Explorer",
    },
    profile: {
      title: "Profil",
      personalInfo: "Informations personnelles",
      personalInfoDescription:
        "Mettez à jour vos informations personnelles pour nous aider à personnaliser votre expérience",
      companyInfo: "Informations sur l'entreprise",
      companyInfoDescription:
        "Parlez-nous de votre expérience professionnelle pour nous aider à vous suggérer des webinaires pertinents",
      security: "Sécurité",
      completion: "Achèvement du profil",
      updating: "Mise à jour du profil...",
      signInRequired: "Veuillez vous connecter pour voir votre profil",
      changePassword: "Changer le mot de passe",
      myWebinars: "Mes webinaires",
      settings: "Paramètres",
      form: {
        firstName: "Prénom",
        lastName: "Nom de famille",
        email: "Email",
        phone: "Téléphone",
        company: "Entreprise",
        country: "Pays",
        industry: "Industrie",
        language: "Langue",
        save: "Sauvegarder les modifications",
        cancel: "Annuler",
        job: "Profession",
        position: function (position: any, arg1: string, position1: string, arg3: JSX.Element): import("react").ReactNode {
          throw new Error("Function not implemented.")
        }
      },
      password: {
        current: "Mot de passe actuel",
        new: "Nouveau mot de passe",
        confirm: "Confirmer le nouveau mot de passe",
        change: "Changer le mot de passe",
        error: "Échec du changement de mot de passe",
        success: "Mot de passe changé avec succès",
      },
      webinars: {
        registered: "Webinaires inscrits",
        attended: "Webinaires suivis",
        noWebinars: "Aucun webinaire trouvé",
      },
    },
    newsletter: {
      title: "Restez informé",
      description: "Abonnez-vous à notre newsletter pour les derniers webinaires",
      email: "Votre adresse email",
      subscribe: "S'abonner",
      success: "Abonnement réussi",
      error: "Échec de l'abonnement",
    },
    footer: {
      description: "Votre destination de choix pour les webinaires professionnels et l'apprentissage en ligne.",
      links: {
        about: "À propos",
        contact: "Contact",
        privacy: "Politique de confidentialité",
        terms: "Conditions d'utilisation",
        help: "Aide",
      },
      social: {
        facebook: "Facebook",
        twitter: "Twitter",
        linkedin: "LinkedIn",
        youtube: "YouTube",
      },
      copyright: "© 2024 WebinarPlatform. Tous droits réservés.",

    },
          chat: {
      title: "Webinova Assistant",
      placeholder: "Tapez votre message ici...",
      send: "Envoyer",
      thinking: "L'IA réfléchit...",
      error: "Échec de l'envoi du message",
      authRequired: "Vous devez être connecté pour utiliser le chatbot",
      welcome: "Bonjour ! Je suis votre assistant IA. Comment puis-je vous aider aujourd'hui ?",
      retry: "Réessayer",
      clear: "Effacer le chat",
      minimize: "Réduire",
      maximize: "Agrandir",
      close: "Fermer le chat",
      typing: "En train de taper...",
      online: "En ligne",
      offline: "Hors ligne",
    },
    speaker: {
    dashboard: {
      title: "Tableau de Bord Orateur",
      description: "Gérez vos webinaires et configuration de streaming",
      noAssignments: "Aucune Affectation d'Orateur",
      noAssignmentsDescription: "Vous n'avez pas encore été assigné comme orateur pour des webinaires. Contactez votre administrateur si vous pensez qu'il s'agit d'une erreur.",
      liveStreaming: "webinaire en direct",
      liveStreamingPlural: "webinaires en direct",
      tabs: {
        current: "En Direct et Prêt",
        upcoming: "À Venir",
        past: "Passés"
      },
      noCurrentWebinars: "Aucun webinaire prêt à diffuser maintenant",
      noCurrentDescription: "Les webinaires apparaissent ici 15 minutes avant leur heure prévue",
      streamStatus: "Statut du Stream",
      streamSettings: "Paramètres de Stream",
      prepareStream: "Préparer le Stream",
      notReady: "Pas Prêt",
      webinarCompleted: "Webinaire Terminé"
    },
    stream: {
      configuration: "Configuration de Stream",
      configurationDescription: "Configurez votre logiciel de streaming (OBS) avec ces paramètres pour :",
      ingestServer: "URL du Serveur d'Ingestion",
      streamKey: "Clé de Stream",
      streamKeyPrivate: "Gardez votre clé de stream privée. Toute personne avec cette clé peut diffuser sur votre webinaire.",
      show: "Afficher",
      hide: "Masquer",
      copied: "Copié !",
      copyFailed: "Échec de la copie",
      copyManually: "Veuillez copier le texte manuellement",
      refreshStatus: "Actualiser le Statut",
      downloadObs: "Télécharger OBS",
      done: "Terminé",
      live: "EN DIRECT",
      offline: "HORS LIGNE",
      streaming: "STREAMING",
      readyToStream: "PRÊT À DIFFUSER",
      liveDescription: "Votre stream est actuellement EN DIRECT. Les participants peuvent maintenant rejoindre et regarder votre webinaire.",
      obsSetup: "Instructions de Configuration d'OBS Studio :",
      obsSteps: [
        "Ouvrez OBS Studio et allez dans Fichier → Paramètres → Stream",
        "Définissez le Service sur \"Personnalisé...\"",
        "Collez l'URL du Serveur d'Ingestion dans le champ \"Serveur\"",
        "Collez la Clé de Stream dans le champ \"Clé de Stream\"",
        "Cliquez sur OK pour sauvegarder les paramètres",
        "Cliquez sur Démarrer le Streaming quand vous êtes prêt à passer en direct"
      ]
    }
  },
  },
}

export function getTranslations(locale: Locale): Translations {
  return translations[locale] || translations.en
}
