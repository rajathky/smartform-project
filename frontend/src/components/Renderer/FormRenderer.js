import React, { useState, useMemo } from 'react';
import {
  Box,
  VStack,
  Button,
  Input,
  Textarea,
  Select,
  Checkbox,
  Radio,
  RadioGroup,
  FormControl,
  FormLabel,
  FormErrorMessage,
  Stack,
  useToast,
} from '@chakra-ui/react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';

function FormRenderer({ form, onSubmit }) {
  const [currentPage, setCurrentPage] = useState(0);
  const [visibleFields, setVisibleFields] = useState(new Set());
  const [responses, setResponses] = useState({});
  const toast = useToast();

  const validationSchema = useMemo(() => {
    const schema = {};
    form.fields.forEach((field) => {
      if (field.required) {
        schema[field.id] = Yup.string().required(`${field.label} is required`);
      } else {
        schema[field.id] = Yup.string();
      }
    });
    return Yup.object().shape(schema);
  }, [form.fields]);

  const checkConditionalVisibility = (field, formValues) => {
    if (!field.conditionalLogic) {
      return true;
    }

    const { conditions, operator, action } = field.conditionalLogic;
    let isVisible = operator === 'AND';

    for (const condition of conditions) {
      const fieldValue = formValues[condition.field] || '';
      let conditionMet = false;

      switch (condition.condition) {
        case 'equals':
          conditionMet = fieldValue === condition.value;
          break;
        case 'not_equals':
          conditionMet = fieldValue !== condition.value;
          break;
        case 'contains':
          conditionMet = fieldValue.includes(condition.value);
          break;
        case 'starts_with':
          conditionMet = fieldValue.startsWith(condition.value);
          break;
        case 'greater_than':
          conditionMet = parseFloat(fieldValue) > parseFloat(condition.value);
          break;
        case 'less_than':
          conditionMet = parseFloat(fieldValue) < parseFloat(condition.value);
          break;
        default:
          conditionMet = false;
      }

      if (operator === 'AND') {
        isVisible = isVisible && conditionMet;
      } else {
        isVisible = isVisible || conditionMet;
      }
    }

    if (action === 'hide') {
      return !isVisible;
    }
    return isVisible;
  };

  const renderField = (field, formik) => {
    const isVisible = checkConditionalVisibility(field, formik.values);
    if (!isVisible) return null;

    const fieldProps = {
      id: field.id,
      isInvalid: formik.touched[field.id] && !!formik.errors[field.id],
      isRequired: field.required,
    };

    let input;

    switch (field.type) {
      case 'text':
        input = (
          <Input
            placeholder={field.placeholder}
            {...formik.getFieldProps(field.id)}
            type="text"
          />
        );
        break;
      case 'textarea':
        input = (
          <Textarea
            placeholder={field.placeholder}
            {...formik.getFieldProps(field.id)}
          />
        );
        break;
      case 'email':
        input = (
          <Input
            placeholder={field.placeholder}
            {...formik.getFieldProps(field.id)}
            type="email"
          />
        );
        break;
      case 'number':
        input = (
          <Input
            placeholder={field.placeholder}
            {...formik.getFieldProps(field.id)}
            type="number"
          />
        );
        break;
      case 'phone':
        input = (
          <Input
            placeholder={field.placeholder}
            {...formik.getFieldProps(field.id)}
            type="tel"
          />
        );
        break;
      case 'date':
        input = (
          <Input
            {...formik.getFieldProps(field.id)}
            type="date"
          />
        );
        break;
      case 'time':
        input = (
          <Input
            {...formik.getFieldProps(field.id)}
            type="time"
          />
        );
        break;
      case 'select':
        input = (
          <Select placeholder="Select an option" {...formik.getFieldProps(field.id)}>
            {field.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        );
        break;
      case 'radio':
        input = (
          <RadioGroup value={formik.values[field.id] || ''}>
            <Stack direction="column">
              {field.options.map((option) => (
                <Radio
                  key={option}
                  value={option}
                  onChange={() => formik.setFieldValue(field.id, option)}
                >
                  {option}
                </Radio>
              ))}
            </Stack>
          </RadioGroup>
        );
        break;
      case 'checkbox':
        input = (
          <Checkbox
            isChecked={formik.values[field.id] === 'on'}
            onChange={() =>
              formik.setFieldValue(field.id, formik.values[field.id] === 'on' ? '' : 'on')
            }
          >
            {field.label}
          </Checkbox>
        );
        break;
      default:
        input = null;
    }

    if (field.type === 'checkbox') {
      return (
        <Box key={field.id} mb={4}>
          {input}
          {fieldProps.isInvalid && (
            <FormErrorMessage>{formik.errors[field.id]}</FormErrorMessage>
          )}
        </Box>
      );
    }

    return (
      <FormControl key={field.id} {...fieldProps}>
        <FormLabel>{field.label}</FormLabel>
        {input}
        {fieldProps.isInvalid && (
          <FormErrorMessage>{formik.errors[field.id]}</FormErrorMessage>
        )}
      </FormControl>
    );
  };

  const handleSubmit = (values) => {
    const submission = {
      id: Math.random().toString(36).substr(2, 9),
      formId: form.id,
      timestamp: new Date().toISOString(),
      responses: values,
      completionRate: ((Object.keys(values).length / form.fields.length) * 100).toFixed(2),
    };

    const submissions = JSON.parse(localStorage.getItem('submissions') || '[]');
    submissions.push(submission);
    localStorage.setItem('submissions', JSON.stringify(submissions));

    toast({
      title: 'Form submitted successfully!',
      status: 'success',
      duration: 3,
      isClosable: true,
    });

    if (onSubmit) onSubmit(submission);
  };

  return (
    <Box maxW="600px" mx="auto" py={8}>
      <Formik
        initialValues={form.fields.reduce((acc, field) => {
          acc[field.id] = '';
          return acc;
        }, {})}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {(formik) => (
          <Form>
            <VStack spacing={6}>
              {form.fields.map((field) => renderField(field, formik))}
              <Button
                type="submit"
                colorScheme="purple"
                w="100%"
                isLoading={formik.isSubmitting}
              >
                Submit
              </Button>
            </VStack>
          </Form>
        )}
      </Formik>
    </Box>
  );
}

export default FormRenderer;
