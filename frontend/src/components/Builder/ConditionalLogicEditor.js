import React, { useState } from 'react';
import {
  Box,
  VStack,
  HStack,
  Button,
  Select,
  Input,
  Card,
  CardBody,
  Text,
  IconButton,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from '@chakra-ui/react';
import { DeleteIcon, AddIcon } from '@chakra-ui/icons';
import { v4 as uuidv4 } from 'uuid';

function ConditionalLogicEditor({ field, allFields, onUpdate }) {
  const [rules, setRules] = useState(field.conditionalLogic?.conditions || []);
  const [operator, setOperator] = useState(field.conditionalLogic?.operator || 'AND');
  const [action, setAction] = useState(field.conditionalLogic?.action || 'show');
  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleAddRule = () => {
    setRules([
      ...rules,
      {
        id: uuidv4(),
        field: '',
        condition: 'equals',
        value: '',
      },
    ]);
  };

  const handleUpdateRule = (ruleId, updates) => {
    setRules(rules.map((r) => (r.id === ruleId ? { ...r, ...updates } : r)));
  };

  const handleDeleteRule = (ruleId) => {
    setRules(rules.filter((r) => r.id !== ruleId));
  };

  const handleSaveLogic = () => {
    if (rules.length > 0) {
      onUpdate({
        operator,
        action,
        conditions: rules,
      });
    } else {
      onUpdate(null);
    }
    onClose();
  };

  const hasLogic = field.conditionalLogic !== null;

  return (
    <>
      <Button
        w="100%"
        size="sm"
        variant={hasLogic ? 'solid' : 'outline'}
        colorScheme="purple"
        onClick={onOpen}
      >
        {hasLogic ? '✓ Conditional Logic Set' : '+ Add Conditional Logic'}
      </Button>

      <Modal isOpen={isOpen} onClose={onClose} size="lg">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Conditional Logic Editor</ModalHeader>
          <ModalBody>
            <VStack spacing={4}>
              <FormControl>
                <Text fontWeight="bold" mb={2}>Action</Text>
                <Select value={action} onChange={(e) => setAction(e.target.value)}>
                  <option value="show">Show this field</option>
                  <option value="hide">Hide this field</option>
                  <option value="skip">Skip to another page</option>
                  <option value="require">Make required</option>
                </Select>
              </FormControl>

              {action === 'skip' && (
                <FormControl>
                  <Text fontWeight="bold" mb={2}>Skip to Page</Text>
                  <Input type="number" placeholder="Page number" />
                </FormControl>
              )}

              <Box w="100%" p={4} bg="gray.50" rounded="md">
                <HStack justify="space-between" mb={4}>
                  <Text fontWeight="bold">Conditions</Text>
                  <Select
                    w="150px"
                    size="sm"
                    value={operator}
                    onChange={(e) => setOperator(e.target.value)}
                  >
                    <option value="AND">ALL conditions</option>
                    <option value="OR">ANY condition</option>
                  </Select>
                </HStack>

                <VStack spacing={3} align="stretch">
                  {rules.map((rule, index) => (
                    <Card key={rule.id} size="sm">
                      <CardBody>
                        <HStack spacing={2}>
                          <Select
                            placeholder="Select field"
                            value={rule.field}
                            onChange={(e) =>
                              handleUpdateRule(rule.id, { field: e.target.value })
                            }
                            size="sm"
                          >
                            {allFields
                              .filter((f) => f.id !== field.id)
                              .map((f) => (
                                <option key={f.id} value={f.id}>
                                  {f.label}
                                </option>
                              ))}
                          </Select>

                          <Select
                            value={rule.condition}
                            onChange={(e) =>
                              handleUpdateRule(rule.id, { condition: e.target.value })
                            }
                            size="sm"
                            w="150px"
                          >
                            <option value="equals">equals</option>
                            <option value="not_equals">not equals</option>
                            <option value="contains">contains</option>
                            <option value="starts_with">starts with</option>
                            <option value="greater_than">greater than</option>
                            <option value="less_than">less than</option>
                          </Select>

                          <Input
                            placeholder="Value"
                            value={rule.value}
                            onChange={(e) =>
                              handleUpdateRule(rule.id, { value: e.target.value })
                            }
                            size="sm"
                          />

                          <IconButton
                            icon={<DeleteIcon />}
                            size="sm"
                            onClick={() => handleDeleteRule(rule.id)}
                            colorScheme="red"
                            variant="ghost"
                          />
                        </HStack>
                      </CardBody>
                    </Card>
                  ))}

                  <Button
                    leftIcon={<AddIcon />}
                    size="sm"
                    variant="outline"
                    w="100%"
                    onClick={handleAddRule}
                  >
                    Add Condition
                  </Button>
                </VStack>
              </Box>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onClose}>
              Cancel
            </Button>
            <Button colorScheme="purple" onClick={handleSaveLogic}>
              Save Logic
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}

function FormControl({ children, display, alignItems }) {
  return (
    <Box display={display} alignItems={alignItems} w="100%">
      {children}
    </Box>
  );
}

export default ConditionalLogicEditor;
