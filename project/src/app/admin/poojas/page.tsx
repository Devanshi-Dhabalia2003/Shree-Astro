'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Plus, Edit, Trash2 } from 'lucide-react';
import CreatePoojaModal from '@/components/admin/create-pooja-modal';
import { getApiUrl } from '@/config/api-config';

interface Pooja {
  _id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  icon: string;
  image: string;
  isActive: boolean;
}

export default function AdminPoojas() {
  const [poojas, setPoojas] = useState<Pooja[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingPooja, setEditingPooja] = useState<Pooja | null>(null);

  const fetchPoojas = async () => {
    try {
      const token = localStorage.getItem('token');
      const apiUrl = getApiUrl();
      const res = await fetch(`${apiUrl}/api/admin/poojas`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setPoojas(data);
    } catch (error) {
      console.error('Failed to fetch poojas:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPoojas();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      const token = localStorage.getItem('token');
      const apiUrl = getApiUrl();
      await fetch(`${apiUrl}/api/admin/poojas/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      setPoojas(poojas.filter(p => p._id !== id));
    } catch (error) {
      console.error('Failed to delete pooja:', error);
    }
  };

  const handleSave = () => {
    setShowCreateModal(false);
    setEditingPooja(null);
    fetchPoojas();
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-200 border-t-purple-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading poojas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 h-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 md:mb-8 gap-4">
        <div>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900">Manage Poojas</h1>
          <p className="text-sm md:text-base text-gray-600 mt-2">Create, edit, and manage all pooja services</p>
        </div>
        <Button
          onClick={() => {
            setEditingPooja(null);
            setShowCreateModal(true);
          }}
          className="w-full md:w-auto flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 md:px-6 py-2 rounded-lg shadow-lg"
        >
          <Plus className="w-5 h-5" />
          Add New Pooja
        </Button>
      </div>

      <CreatePoojaModal
        isOpen={showCreateModal}
        onClose={() => {
          setShowCreateModal(false);
          setEditingPooja(null);
        }}
        pooja={editingPooja}
        onSave={handleSave}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {poojas.map((pooja) => (
          <Card key={pooja._id} className="overflow-hidden hover:shadow-lg transition">
            <div className="relative h-48 bg-gray-200">
              <img
                src={
                  pooja.image.startsWith('http')
                    ? pooja.image
                    : `${getApiUrl()}${pooja.image}`
                }
                alt={pooja.name}
                className="w-full h-full object-cover"
              />
              {!pooja.isActive && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="text-white font-bold">INACTIVE</span>
                </div>
              )}
            </div>

            <CardHeader>
              <CardTitle className="text-xl">{pooja.name}</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600 line-clamp-2">
                {pooja.description}
              </p>

              <div className="flex justify-between text-sm">
                <span className="font-semibold">Price:</span>
                <span>₹{pooja.price}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="font-semibold">Duration:</span>
                <span>{pooja.duration}</span>
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 flex items-center justify-center gap-2"
                  onClick={() => {
                    setEditingPooja(pooja);
                    setShowCreateModal(true);
                  }}
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </Button>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="destructive"
                      size="sm"
                      className="flex-1 flex items-center justify-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete Pooja</AlertDialogTitle>
                      <AlertDialogDescription>
                        Are you sure? This action cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogAction
                      onClick={() => handleDelete(pooja._id)}
                      className="bg-destructive"
                    >
                      Delete
                    </AlertDialogAction>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}