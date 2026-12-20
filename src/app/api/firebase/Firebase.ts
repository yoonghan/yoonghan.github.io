import { cert, getApps, initializeApp } from "firebase-admin/app"
import { getFirestore } from "firebase-admin/firestore"
import { getStorage } from "firebase-admin/storage"
import { hasEmptyValueInObject } from "@/components/utils/common/object"

const getFirebaseCredential = (validCredentials: {
	[key: string]: string
}): any => {
	return {
		type: "service_account",
		project_id: validCredentials.FIREBASE_PROJECT_ID,
		private_key_id: validCredentials.FIREBASE_PRIVATE_KEY_ID,
		private_key: validCredentials.FIREBASE_PRIVATE_KEY,
		client_email: validCredentials.FIREBASE_CLIENT_EMAIL,
		client_id: validCredentials.FIREBASE_CLIENT_ID,
		auth_uri: "https://accounts.google.com/o/oauth2/auth",
		token_uri: "https://oauth2.googleapis.com/token",
		auth_provider_x509_cert_url:
			"https://www.googleapis.com/oauth2/v1/certs",
		client_x509_cert_url: validCredentials.FIREBASE_CLIENT_X509_CERT_URL,
	}
}

// biome-ignore lint/complexity/noStaticOnlyClass: Expected
export class Firebase {
	public static readonly getValidCredentials = (): {
		[key: string]: string
	} => {
		const {
			FIREBASE_BUCKET,
			FIREBASE_PROJECT_ID,
			FIREBASE_PRIVATE_KEY_ID,
			FIREBASE_PRIVATE_KEY,
			FIREBASE_CLIENT_EMAIL,
			FIREBASE_CLIENT_ID,
			FIREBASE_CLIENT_X509_CERT_URL,
			FIREBASE_DATABASE_URL,
		} = process.env
		const keyValue = {
			FIREBASE_BUCKET,
			FIREBASE_PROJECT_ID,
			FIREBASE_PRIVATE_KEY_ID,
			FIREBASE_PRIVATE_KEY,
			FIREBASE_CLIENT_EMAIL,
			FIREBASE_CLIENT_ID,
			FIREBASE_CLIENT_X509_CERT_URL,
			FIREBASE_DATABASE_URL,
		}
		if (hasEmptyValueInObject(keyValue)) {
			throw new Error("One of the Firebase key was not initialized.")
		}
		return keyValue as { [key: string]: string }
	}

	public static readonly getFirebaseInitializeApp = () => {
		const validCredentials = this.getValidCredentials()
		/* istanbul ignore next */
		if (getApps().length === 0) {
			return initializeApp({
				credential: cert(getFirebaseCredential(validCredentials)),
				storageBucket: validCredentials.FIREBASE_BUCKET,
				databaseURL: validCredentials.FIREBASE_DATABASE_URL,
			})
		}
		return getApps()[0]
	}

	public static readonly getStorageBucket = () =>
		getStorage(Firebase.getFirebaseInitializeApp()).bucket()

	public static readonly getFirestore = () =>
		getFirestore(Firebase.getFirebaseInitializeApp())
}