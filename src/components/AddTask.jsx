"use client";

import { Envelope } from "@gravity-ui/icons";
import {
  Button,
  Form,
  Input,
  Label,
  Modal,
  Surface,
  TextField,
  useOverlayState,
  ListBox,
  Select,
} from "@heroui/react";

const AddTask = ({ createATask }) => {
  return (
    <Modal>
      <Button variant="secondary">Add A Task</Button>
      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-accent-soft text-accent-soft-foreground">
                <Envelope className="size-5" />
              </Modal.Icon>
              <Modal.Heading>Add A Task</Modal.Heading>
            </Modal.Header>
            <Modal.Body className="p-6">
              <Surface variant="default">
                <form
                  action={createATask}
                  className="flex flex-col gap-4"
                  id="contact-form"
                >
                  <TextField
                    className="w-full"
                    name="title"
                    type="text"
                    variant="secondary"
                  >
                    <Label>Task Title</Label>
                    <Input placeholder="Enter your title" />
                  </TextField>
                  <TextField
                    className="w-full"
                    name="description"
                    type="text"
                    variant="secondary"
                  >
                    <Label>Task Description</Label>
                    <Input placeholder="Enter your description" />
                  </TextField>
                  {/* Priorotity section */}
                  <Select name="priority" className="w-[256px]" placeholder="Select one">
                    <Label>Priority</Label>
                    <Select.Trigger>
                      <Select.Value />
                      <Select.Indicator />
                    </Select.Trigger>
                    <Select.Popover>
                      <ListBox>
                        <ListBox.Item id="high" textValue="high">
                          high
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                        <ListBox.Item id="urgent" textValue="urgent">
                          urgent
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                        <ListBox.Item id="medium" textValue="medium">
                          medium
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                        <ListBox.Item id="low" textValue="low">
                          low
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                      </ListBox>
                    </Select.Popover>
                  </Select>
                  {/* Status section */}
                  <Select name="status" className="w-[256px]" placeholder="Select one">
                    <Label>Status</Label>
                    <Select.Trigger>
                      <Select.Value />
                      <Select.Indicator />
                    </Select.Trigger>
                    <Select.Popover>
                      <ListBox>
                        <ListBox.Item id="todo" textValue="todo">
                          Todo
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                        <ListBox.Item id="in-progress" textValue="in-progress">
                          in-progress
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                        <ListBox.Item id="review" textValue="review">
                          review
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                        <ListBox.Item id="done" textValue="done">
                          done
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                      </ListBox>
                    </Select.Popover>
                  </Select>
                  <TextField
                    className="w-full"
                    name="assignedTo"
                    variant="secondary"
                  >
                    <Label>assignedTo</Label>
                    <Input placeholder="Enter your assignedTo" />
                  </TextField>
                  <Modal.Footer>
                    <Button variant="secondary">Cancel</Button>
                    <Button slot="close" form="contact-form" type="submit">
                      Add Task
                    </Button>
                  </Modal.Footer>
                </form>
              </Surface>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
};

export default AddTask;
