import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    RefreshControl,
    Alert,
} from 'react-native';
import { Plus, Trash2, Edit2, FileText } from 'lucide-react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getNotes, deleteNote, API_BASE_URL } from '../services/api';

const NotesList = ({ navigation }) => {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchNotes = async () => {
        console.log('Fetching notes from:', `${API_BASE_URL}/notes`);
        try {
            const response = await getNotes();
            console.log('Notes fetched successfully:', response.data.length, 'notes found');
            setNotes(response.data);
        } catch (error) {
            console.error('Error fetching notes:');
            if (error.response) {
                // Server responded with a status code outside the 2xx range
                console.log('Server Error Status:', error.response.status);
                console.log('Server Error Data:', error.response.data);
                Alert.alert('Server Error', `Error ${error.response.status}: ${error.response.data.message || 'Unknown error'}`);
            } else if (error.request) {
                // Request was made but no response was received
                console.log('Network Error: No response received. Check if backend is running and accessible.');
                console.log('Target URL:', `${API_BASE_URL}/notes`);
                Alert.alert('Network Error', 'Could not reach the server. Is the backend running?');
            } else {
                // Something else happened while setting up the request
                console.log('Request Setup Error:', error.message);
                Alert.alert('Error', error.message);
            }
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchNotes();
        }, [])
    );

    const onRefresh = () => {
        setRefreshing(true);
        fetchNotes();
    };

    const handleDelete = async (id) => {
        Alert.alert(
            'Delete Note',
            'Are you sure you want to delete this note?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await deleteNote(id);
                            setNotes(notes.filter((note) => note._id !== id));
                        } catch (error) {
                            console.error('Error deleting note:', error);
                            Alert.alert('Error', 'Could not delete note.');
                        }
                    },
                },
            ]
        );
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.noteCard}
            onPress={() => navigation.navigate('EditNote', { noteId: item._id })}
        >
            <View style={styles.noteHeader}>
                <Text style={styles.noteTitle} numberOfLines={1}>
                    {item.title}
                </Text>
                <TouchableOpacity onPress={() => handleDelete(item._id)}>
                    <Trash2 size={20} color="#FF6B6B" />
                </TouchableOpacity>
            </View>
            <Text style={styles.noteContent} numberOfLines={3}>
                {item.content}
            </Text>
            <Text style={styles.noteDate}>
                {new Date(item.updatedAt).toLocaleDateString()}
            </Text>
        </TouchableOpacity>
    );

    if (loading && !refreshing) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#4A90E2" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={notes}
                keyExtractor={(item) => item._id}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <FileText size={48} color="#CCC" />
                        <Text style={styles.emptyText}>No notes yet. Tap + to add one!</Text>
                    </View>
                }
            />
            <TouchableOpacity
                style={styles.fab}
                onPress={() => navigation.navigate('EditNote')}
            >
                <Plus size={30} color="#FFF" />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F9FB',
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContent: {
        padding: 16,
        paddingBottom: 80,
    },
    noteCard: {
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    noteHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    noteTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        flex: 1,
    },
    noteContent: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
        marginBottom: 12,
    },
    noteDate: {
        fontSize: 12,
        color: '#999',
        textAlign: 'right',
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 100,
    },
    emptyText: {
        marginTop: 16,
        fontSize: 16,
        color: '#999',
    },
    fab: {
        position: 'absolute',
        right: 20,
        bottom: 40, // Increased from 20 to provide more margin
        backgroundColor: '#4A90E2',
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
});

export default NotesList;
