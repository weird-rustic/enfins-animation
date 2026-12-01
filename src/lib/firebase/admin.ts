
import "server-only";

import {
    applicationDefault,
    cert,
    getApps,
    initializeApp,
    type App,
} from "firebase-admin/app";

import { getAuth } from "firebase-admin/auth";

import { getFirestore } from "firebase-admin/firestore";


type ServiceAccountJson = {
    project_id?: string;
    client_email?: string;
    private_key?: string;
};


function getFirebaseProjectId(): string {
    const projectId = process.env.FIREBASE_PROJECT_ID;

    if (!projectId) {
        throw new Error(
            "Missing FIREBASE_PROJECT_ID environment variable.",
        );
    }

    return projectId;
}


function getAdminCredential() {
    const serviceAccountJson =
        process.env.FIREBASE_SERVICE_ACCOUNT_JSON;

    if (serviceAccountJson) {
        let serviceAccount: ServiceAccountJson;

        try {
            serviceAccount = JSON.parse(serviceAccountJson) as ServiceAccountJson;
        } catch {
            throw new Error(
                "FIREBASE_SERVICE_ACCOUNT_JSON contains invalid JSON.",
            );
        }

        if (
            !serviceAccount.project_id ||
            !serviceAccount.client_email ||
            !serviceAccount.private_key
        ) {
            throw new Error(
                "Firebase service account JSON is missing required fields.",
            );
        }

        return cert({
            projectId: serviceAccount.project_id,
            clientEmail: serviceAccount.client_email,
            privateKey: serviceAccount.private_key,
        });
    }

    // Local development uses GOOGLE_APPLICATION_CREDENTIALS.
    return applicationDefault();
}


export function getFirebaseAdminApp(): App {
    const existingApp = getApps().find(
        (app) => app.name === "enfins-admin",
    );

    if (existingApp) {
        return existingApp;
    }

    const projectId = getFirebaseProjectId();

    return initializeApp(
        {
            credential: getAdminCredential(),
            projectId,
        },
        "enfins-admin",
    );
}


export function getFirebaseAdminAuth() {
    return getAuth(getFirebaseAdminApp());
}


export function getFirebaseAdminDb() {
    return getFirestore(getFirebaseAdminApp());
}
