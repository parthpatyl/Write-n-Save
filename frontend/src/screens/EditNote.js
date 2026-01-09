import React, { useState, useEffect } from 'react';
import {
    View,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import { Check, ArrowLeft } from 'lucide-react-native';
import { getNote, createNote, updateNote } from '../services/api';

const EditNote = ({ route, navigation }) => {
    const { noteId } = route.params || {};
    const isEditing = !!noteId;

    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(isEditing);

    useEffect(() => {
        if (isEditing) {
            fetchNote();
        }
    }, [noteId]);

    const fetchNote = async () => {
        try {
            const response = await getNote(noteId);
            setTitle(response.data.title);
            setContent(response.data.content);
        } catch (error) {
            console.error('Error fetching note:', error);
            Alert.alert('Error', 'Could not fetch note details.');
            navigation.goBack();
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!title.trim() || !content.trim()) {
            Alert.alert('Error', 'Please fill in both title and content.');
            return;
        }

        try {
            if (isEditing) {
                await updateNote(noteId, { title, content });
            } else {
                await createNote({ title, content });
            }
            navigation.goBack();
        } catch (error) {
            console.error('Error saving note:', error);
            Alert.alert('Error', 'Could not save the note.');
        }
    };

    if (loading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#4A90E2" />
            </View>
        );
    }

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ArrowLeft size={24} color="#333" />
                </TouchableOpacity>
                <TouchableOpacity onPress={handleSave}>
                    <Check size={24} color="#4A90E2" />
                </TouchableOpacity>
            </View>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <TextInput
                    style={styles.titleInput}
                    placeholder="Title"
                    value={title}
                    onChangeText={setTitle}
                    placeholderTextColor="#999"
                />
                <TextInput
                    style={styles.contentInput}
                    placeholder="Start typing..."
                    value={content}
                    onChangeText={setContent}
                    multiline
                    textAlignVertical="top"
                    placeholderTextColor="#999"
                />
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF',
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 16,
        paddingTop: Platform.OS === 'android' ? 40 : 16,
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
    },
    scrollContent: {
        padding: 20,
        flexGrow: 1,
    },
    titleInput: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 20,
    },
    contentInput: {
        fontSize: 16,
        color: '#444',
        flex: 1,
        minHeight: 300,
        lineHeight: 24,
    },
});

export default EditNote;
