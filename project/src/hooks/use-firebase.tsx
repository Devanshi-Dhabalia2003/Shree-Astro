'use client';
import { useContext } from 'react';
import { FirebaseContext } from '@/components/firebase-provider';

// This is a re-export of the useFirebase hook from the provider
// to make it easier to import from a single location.
export { useFirebase } from '@/components/firebase-provider';
