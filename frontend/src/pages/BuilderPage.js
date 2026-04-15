import React, { useState } from 'react';
import {
  VStack,
  HStack,
  Button,
  Input,
  Card,
  CardBody,
  Text,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Grid,
  GridItem,
  IconButton,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  useToast,
} from '@chakra-ui/react';
import { DeleteIcon, CopyIcon, ExternalLinkIcon, ViewIcon } from '@chakra-ui/icons';
import { Link as RouterLink } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import FormBuilder from '../components/Builder/FormBuilder';

function BuilderPage({ forms, setForms }) {
  const [selectedForm, setSelectedForm] = useState(null);
  const [newFormName, setNewFormName] = useState('');
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();

  const createNewForm = () => {
    if (!newFormName.trim()) {
      toast({
        title: 'Please enter a form name',
        status: 'warning',
        duration: 2,
        isClosable: true,
      });
      return;
    }

    const newForm = {
      id: uuidv4(),
      name: newFormName,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      fields: [],
    };

    setForms([...forms, newForm]);
    setNewFormName('');
    setSelectedForm(newForm);
    onClose();

    toast({
      title: 'Form created successfully!',
      status: 'success',
      duration: 2,
      isClosable: true,
    });
  };

  const deleteForm = (formId) => {
    const updatedForms = forms.filter((f) => f.id !== formId);
    setForms(updatedForms);
    if (selectedForm?.id === formId) {
      setSelectedForm(null);
    }
    toast({
      title: 'Form deleted',
      status: 'info',
      duration: 2,
      isClosable: true,
    });
  };

  const duplicateForm = (form) => {
    const newForm = {
      ...form,
      id: uuidv4(),
      name: `${form.name} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setForms([...forms, newForm]);
    toast({
      title: 'Form duplicated successfully!',
      status: 'success',
      duration: 2,
      isClosable: true,
    });
  };

  const updateSelectedForm = (updatedForm) => {
    const updatedForms = forms.map((f) =>
      f.id === updatedForm.id
        ? { ...updatedForm, updatedAt: new Date().toISOString() }
        : f
    );
    setForms(updatedForms);
    setSelectedForm({ ...updatedForm, updatedAt: new Date().toISOString() });
  };

  return (
    <VStack spacing={6} align="stretch">
      {/* Header */}
      <HStack justify="space-between">
        <VStack align="start">
          <Text fontSize="2xl" fontWeight="bold">
            Form Builder
          </Text>
          <Text color="gray.600">Create and manage your forms</Text>
        </VStack>
        <Button colorScheme="purple" size="lg" onClick={onOpen}>
          + Create New Form
        </Button>
      </HStack>

      {/* Main Content */}
      {selectedForm ? (
        <VStack spacing={4} align="stretch">
          <HStack justify="space-between">
            <VStack align="start">
              <Text fontSize="xl" fontWeight="bold">
                {selectedForm.name}
              </Text>
              <Text fontSize="sm" color="gray.500">
                {selectedForm.fields.length} fields
              </Text>
            </VStack>
            <HStack>
              <Button
                as={RouterLink}
                to={`/form/${selectedForm.id}`}
                rightIcon={<ExternalLinkIcon />}
                size="sm"
                variant="outline"
              >
                Preview
              </Button>
              <Button
                as={RouterLink}
                to={`/analytics/${selectedForm.id}`}
                rightIcon={<ViewIcon />}
                size="sm"
                variant="outline"
              >
                Analytics
              </Button>
              <Button onClick={() => setSelectedForm(null)} variant="ghost" size="sm">
                Back to List
              </Button>
            </HStack>
          </HStack>

          {/* Form Builder */}
          <FormBuilder form={selectedForm} onUpdate={updateSelectedForm} />
        </VStack>
      ) : (
        <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }} gap={6}>
          {forms.length === 0 ? (
            <Card>
              <CardBody textAlign="center" py={12}>
                <Text color="gray.500" mb={4}>
                  No forms yet. Create one to get started!
                </Text>
                <Button colorScheme="purple" onClick={onOpen}>
                  Create First Form
                </Button>
              </CardBody>
            </Card>
          ) : (
            forms.map((form) => (
              <Card
                key={form.id}
                cursor="pointer"
                _hover={{ shadow: 'md' }}
                transition="all 0.2s"
                onClick={() => setSelectedForm(form)}
              >
                <CardBody>
                  <VStack align="start" spacing={4}>
                    <VStack align="start" spacing={0}>
                      <Text fontWeight="bold">{form.name}</Text>
                      <Text fontSize="sm" color="gray.500">
                        {form.fields.length} fields
                      </Text>
                      <Text fontSize="xs" color="gray.400">
                        Created: {new Date(form.createdAt).toLocaleDateString()}
                      </Text>
                    </VStack>
                    <HStack spacing={2} w="100%">
                      <Button
                        as={RouterLink}
                        to={`/form/${form.id}`}
                        size="sm"
                        flex={1}
                        variant="outline"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Preview
                      </Button>
                      <Button
                        as={RouterLink}
                        to={`/analytics/${form.id}`}
                        size="sm"
                        flex={1}
                        variant="outline"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Analytics
                      </Button>
                      <Menu>
                        <MenuButton
                          as={IconButton}
                          icon={<Icon value="..." />}
                          size="sm"
                          variant="ghost"
                          onClick={(e) => e.stopPropagation()}
                        />
                        <MenuList>
                          <MenuItem onClick={() => duplicateForm(form)}>
                            <CopyIcon mr={2} /> Duplicate
                          </MenuItem>
                          <MenuItem
                            onClick={() => deleteForm(form.id)}
                            color="red.600"
                          >
                            <DeleteIcon mr={2} /> Delete
                          </MenuItem>
                        </MenuList>
                      </Menu>
                    </HStack>
                  </VStack>
                </CardBody>
              </Card>
            ))
          )}
        </Grid>
      )}

      {/* Create Form Modal */}
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Create New Form</ModalHeader>
          <ModalBody>
            <Input
              placeholder="Enter form name"
              value={newFormName}
              onChange={(e) => setNewFormName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && createNewForm()}
            />
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onClose}>
              Cancel
            </Button>
            <Button colorScheme="purple" onClick={createNewForm}>
              Create
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </VStack>
  );
}

function Icon({ value }) {
  return <Text>{value}</Text>;
}

export default BuilderPage;
