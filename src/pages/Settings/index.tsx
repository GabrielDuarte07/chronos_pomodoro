import { SaveIcon } from "lucide-react";
import { Container } from "../../components/Container";
import { DefaultButton } from "../../components/DefaultButton";
import { DefaultInput } from "../../components/DefaultInput";
import { Heading } from "../../components/Heading";
import { MainTemplate } from "../../templates/MainTemplate";
import { useEffect, useRef, type FormEvent } from "react";
import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";
import { showMessage } from "../../adapters/showMessage";
import { TaskActionTypes } from "../../contexts/TaskContext/taskActions";

export function Settings() {
  const { state, dispatch } = useTaskContext();
  const workTimeInput = useRef<HTMLInputElement>(null);
  const shortBreakTimeInput = useRef<HTMLInputElement>(null);
  const longBreakTimeInput = useRef<HTMLInputElement>(null);

  function handleSaveSettings(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    showMessage.dismiss();

    const formErrors = [];

    const workTimeValue = Number(workTimeInput.current?.value);
    const shortBreakTimeValue = Number(shortBreakTimeInput.current?.value);
    const longBreakTimeValue = Number(longBreakTimeInput.current?.value);

    if (
      isNaN(workTimeValue) ||
      isNaN(shortBreakTimeValue) ||
      isNaN(longBreakTimeValue)
    ) {
      formErrors.push("Please input only numbers for ALL the fields");
    }

    if (workTimeValue < 1 || workTimeValue > 99) {
      formErrors.push("Input values between 1 and 99 for work time");
    }

    if (shortBreakTimeValue < 1 || shortBreakTimeValue > 30) {
      formErrors.push("Input values between 1 and 30 for short break time");
    }

    if (workTimeValue < 1 || workTimeValue > 60) {
      formErrors.push("Input values between 1 and 60 for long break time");
    }

    if (formErrors.length > 0) {
      formErrors.forEach((error) => {
        showMessage.error(error);
      });
      return;
    }

    dispatch({
      type: TaskActionTypes.CHANGE_SETTINGS,
      payload: {
        workTime: workTimeValue,
        shortBreakTime: shortBreakTimeValue,
        longBreakTime: longBreakTimeValue,
      },
    });

    showMessage.success("Settings saved");
  }

  useEffect(() => {
    document.title = "Settings - Chronos Pomodoro";
  }, []);

  return (
    <MainTemplate>
      <Container>
        <Heading>Settings</Heading>
      </Container>

      <Container>
        <p style={{ textAlign: "center" }}>
          Modify the settings to focus time, short break and long break
        </p>
      </Container>

      <Container>
        <form action="" className="form" onSubmit={handleSaveSettings}>
          <div className="formRow">
            <DefaultInput
              id="worktime"
              labelText="Focus"
              ref={workTimeInput}
              defaultValue={state.config.workTime}
              type="number"
            />
          </div>
          <div className="formRow">
            <DefaultInput
              id="shortBreakTime"
              labelText="Short Break"
              ref={shortBreakTimeInput}
              defaultValue={state.config.shortBreakTime}
              type="number"
            />
          </div>
          <div className="formRow">
            <DefaultInput
              id="longBreakTime"
              labelText="Long Break"
              ref={longBreakTimeInput}
              defaultValue={state.config.longBreakTime}
              type="number"
            />
          </div>
          <div className="formRow">
            <DefaultButton
              icon={<SaveIcon />}
              aria-label="save settings"
              title="save settings"
            />
          </div>
        </form>
      </Container>
    </MainTemplate>
  );
}
