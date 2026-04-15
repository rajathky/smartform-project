import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import {
  Box,
  VStack,
  HStack,
  Button,
  Card,
  CardBody,
  Text,
  IconButton,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Input,
  Select,
  Switch,
  FormControl,
  FormLabel,
  Textarea,
} from '@chakra-ui/react';
import { DeleteIcon, EditIcon, AddIcon } from '@chakra-ui/icons';
import { v4 as uuidv4 } from 'uuid';
import ConditionalLogicEditor from './ConditionalLogicEditor';

const FIELD_TYPES = [
  { id: 'text', label: 'Short Text', icon: '📝' },
  { id: 'textarea', label: 'Long Text', icon: '📄' },
  { id: 'email', label: 'Email', icon: '📧' },
  { id: 'number', label: 'Number', icon: '🔢' },
  { id: 'phone', label: 'Phone', icon: '📱' },
  { id: 'select', label: 'Dropdown', icon: '📋' },
  { id: 'checkbox', label: 'Checkbox', icon: '☑️' },
  { id: 'radio', label: 'Radio Button', icon: '⭕' },
  { id: 'date', label: 'Date', icon: '📅' },
  { id: 'time', label: 'Time', icon: '⏰' },
];

function FormBuilder({ form, onUpdate }) {
  const [editingField, setEditingField] = useState(null);
  const [fieldConfig, setFieldConfig] = useState({});
  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleDragEnd = (result) => {
    const { source, destination, type } = result;

    if (!destination) return;

    if (type === 'FIELD_TYPE') {
      if (source.droppableId === 'available-fields' && destination.droppableId === 'form-fields') {
        const fieldType = FIELD_TYPES[source.index];
        const newField = {
          id: uuidv4(),
          type: fieldType.id,
          label: fieldType.label,
          required: false,
          options: fieldType.id === 'select' || fieldType.id === 'radio' ? ['Option 1'] : [],
          placeholder: '',
          conditionalLogic: null,
        };

        const updatedFields = [...form.fields];
        updatedFields.splice(destination.index, 0, newField);
        onUpdate({ ...form, fields: updatedFields });
      }
    } else if (type === 'FORM_FIELD') {
      const updatedFields = Array.from(form.fields);
      const [reorderedField] = updatedFields.splice(source.index, 1);
      updatedFields.splice(destination.index, 0, reorderedField);
      onUpdate({ ...form, fields: updatedFields });
    }
  };

  const deleteField = (fieldId) => {
    const updatedFields = form.fields.filter((f) => f.id !== fieldId);
    onUpdate({ ...form, fields: updatedFields });
  };

  const editField = (field) => {
    setEditingField(field);
    setFieldConfig(field);
    onOpen();
  };

  const saveFieldConfig = () => {
    if (editingField) {
      const updatedFields = form.fields.map((f) =>
        f.id === editingField.id ? fieldConfig : f
      );
      onUpdate({ ...form, fields: updatedFields });
    }
    onClose();
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <HStack align="flex-start" spacing={6}>
        {/* Available Fields */}
        <Box w="25%" bg="white" p={4} rounded="lg" shadow="sm" maxH="70vh" overflowY="auto">
          <Text fontWeight="bold" mb={4}>
            Available Fields
          </Text>
          <Droppable droppableId="available-fields" type="FIELD_TYPE" isDropDisabled={true}>
            {(provided, snapshot) => (
              <VStack
                {...provided.droppableProps}
                ref={provided.innerRef}
                spacing={2}
                align="stretch"
              >
                {FIELD_TYPES.map((field, index) => (
                  <Draggable key={field.id} draggableId={`field-${field.id}`} index={index}>
                    {(provided, snapshot) => (
                      <Card
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        bg={snapshot.isDragging ? 'purple.100' : 'gray.50'}
                        cursor="grab"
                        _active={{ cursor: 'grabbing' }}
                      >
                        <CardBody py={2} px={3}>
                          <HStack spacing={2}>
                            <Text fontSize="lg">{field.icon}</Text>
                            <Text fontSize="sm">{field.label}</Text>
                          </HStack>
                        </CardBody>
                      </Card>
                    )}
                  </Draggable>
                ))}
              </VStack>
            )}
          </Droppable>
        </Box>

        {/* Form Builder */}
        <Box flex={1} bg="white" p={6} rounded="lg" shadow="sm" minH="70vh">
          <Text fontWeight="bold" mb={4} fontSize="lg">
            Form Fields
          </Text>
          <Droppable droppableId="form-fields" type="FORM_FIELD">
            {(provided, snapshot) => (
              <VStack
                {...provided.droppableProps}
                ref={provided.innerRef}
                spacing={4}
                align="stretch"
                minH="500px"
                bg={snapshot.isDraggingOver ? 'blue.50' : 'transparent'}
                p={4}
                rounded="md"
                border="2px dashed"
                borderColor={snapshot.isDraggingOver ? 'blue.400' : 'gray.200'}
              >
                {form.fields.length === 0 ? (
                  <Text color="gray.400" textAlign="center">
                    Drag fields here to build your form
                  </Text>
                ) : (
                  form.fields.map((field, index) => (
                    <Draggable key={field.id} draggableId={field.id} index={index}>
                      {(provided, snapshot) => (
                        <Card
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          bg={snapshot.isDragging ? 'blue.50' : 'white'}
                          border="1px"
                          borderColor="gray.200"
                          w="100%"
                        >
                          <CardBody>
                            <HStack justify="space-between" align="start">
                              <VStack align="start" flex={1}>
                                <HStack>
                                  <Text fontWeight="bold">{field.label}</Text>
                                  {field.required && <Text color="red.500">*</Text>}
                                </HStack>
                                <Text fontSize="sm" color="gray.500">
                                  {field.type}
                                </Text>
                                {field.conditionalLogic && (
                                  <Text fontSize="xs" color="purple.600" fontStyle="italic">
                                    Conditional: {field.conditionalLogic.operator} rule
                                  </Text>
                                )}
                              </VStack>
                              <HStack spacing={2}>
                                <IconButton
                                  icon={<EditIcon />}
                                  size="sm"
                                  onClick={() => editField(field)}
                                  colorScheme="blue"
                                  variant="ghost"
                                />
                                <IconButton
                                  icon={<DeleteIcon />}
                                  size="sm"
                                  onClick={() => deleteField(field.id)}
                                  colorScheme="red"
                                  variant="ghost"
                                />
                              </HStack>
                            </HStack>
                          </CardBody>
                        </Card>
                      )}
                    </Draggable>
                  ))
                )}
                {provided.placeholder}
              </VStack>
            )}
          </Droppable>
        </Box>
      </HStack>

      {/* Edit Field Modal */}
      <Modal isOpen={isOpen} onClose={onClose} size="lg">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Edit Field</ModalHeader>
          <ModalBody>
            <VStack spacing={4}>
              <FormControl>
                <FormLabel>Field Label</FormLabel>
                <Input
                  value={fieldConfig.label || ''}
                  onChange={(e) =>
                    setFieldConfig({ ...fieldConfig, label: e.target.value })
                  }
                />
              </FormControl>

              <FormControl>
                <FormLabel>Field Type</FormLabel>
                <Select
                  value={fieldConfig.type || ''}
                  onChange={(e) =>
                    setFieldConfig({ ...fieldConfig, type: e.target.value })
                  }
                >
                  {FIELD_TYPES.map((ft) => (
                    <option key={ft.id} value={ft.id}>
                      {ft.label}
                    </option>
                  ))}
                </Select>
              </FormControl>

              <FormControl>
                <FormLabel>Placeholder</FormLabel>
                <Input
                  value={fieldConfig.placeholder || ''}
                  onChange={(e) =>
                    setFieldConfig({ ...fieldConfig, placeholder: e.target.value })
                  }
                />
              </FormControl>

              <FormControl display="flex" alignItems="center">
                <FormLabel mb={0}>Required Field</FormLabel>
                <Switch
                  isChecked={fieldConfig.required || false}
                  onChange={(e) =>
                    setFieldConfig({ ...fieldConfig, required: e.target.checked })
                  }
                />
              </FormControl>

              {(fieldConfig.type === 'select' || fieldConfig.type === 'radio') && (
                <FormControl>
                  <FormLabel>Options (one per line)</FormLabel>
                  <Textarea
                    value={fieldConfig.options?.join('\n') || ''}
                    onChange={(e) =>
                      setFieldConfig({
                        ...fieldConfig,
                        options: e.target.value.split('\n').filter((o) => o.trim()),
                      })
                    }
                  />
                </FormControl>
              )}

              <ConditionalLogicEditor
                field={fieldConfig}
                allFields={form.fields}
                onUpdate={(logic) =>
                  setFieldConfig({ ...fieldConfig, conditionalLogic: logic })
                }
              />
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onClose}>
              Cancel
            </Button>
            <Button colorScheme="purple" onClick={saveFieldConfig}>
              Save
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </DragDropContext>
  );
}

export default FormBuilder;
