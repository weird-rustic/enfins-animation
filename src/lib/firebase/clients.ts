
import {
    getApps,
    initializeApp,
    type FirebaseApp,
    type FirebaseOptions,
} from "firebase/app";

import {
    getAuth,
    type Auth,
} from "firebase/auth";

import {
    getFirestore,
    type Firestore,
} from "firebase/firestore";


function getFirebaseConfig(): FirebaseOptions {
    const config: FirebaseOptions = {
        apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
        authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
        storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
        messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
        appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    };

    const requiredValues = {
        apiKey: config.apiKey,
        authDomain: config.authDomain,
        projectId: config.projectId,
        appId: config.appId,
    };

    const missingVariables = Object.entries(requiredValues)
        .filter(([, value]) => !value)
        .map(([key]) => key);

    if (missingVariables.length > 0) {
        throw new Error(
            `Missing Firebase client configuration: ${missingVariables.join(", ")}`,
        );
    }

    return config;
}


export function getFirebaseApp(): FirebaseApp {
    const existingApp = getApps().find(
        (app) => app.name === "[DEFAULT]",
    );

    if (existingApp) {
        return existingApp;
    }

    return initializeApp(getFirebaseConfig());
}


export function getFirebaseAuth(): Auth {
    return getAuth(getFirebaseApp());
}


export function getFirebaseDb(): Firestore {
    return getFirestore(getFirebaseApp());
}
