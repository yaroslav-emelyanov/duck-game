import { Button, Field, Flex, Heading, Input, Text } from "@chakra-ui/react";
import { useActionState } from "react";

import { login } from "../api/user";
import { router } from "../router";

const loginAction = async (
  _: unknown,
  formData: FormData
): Promise<{ message: string } | null> => {
  const username = formData.get("username")!.toString();
  const password = formData.get("password")!.toString();

  try {
    const { token } = await login({ username, password });

    localStorage.setItem("token", token);

    router.navigate("/rounds");

    return null;
  } catch (e) {
    if (e instanceof Error) {
      return { message: e.message };
    }

    return { message: "Something going wrong" };
  }
};

export const Login = () => {
  const [state, formAction, isPending] = useActionState(loginAction, null);

  return (
    <form action={formAction}>
      <Flex
        w="full"
        h="vh"
        align="center"
        justify="center"
        backgroundColor="bg.info"
      >
        <Flex
          p="5"
          w="6/12"
          direction="column"
          gap="3"
          borderRadius="md"
          backgroundColor="bg.panel"
        >
          <Heading>Войти</Heading>
          <Field.Root required>
            <Field.Label>Имя пользователя:</Field.Label>
            <Input name="username" maxLength={32} minLength={3} />
          </Field.Root>
          <Field.Root required>
            <Field.Label>Пароль:</Field.Label>
            <Input
              name="password"
              type="password"
              maxLength={64}
              minLength={3}
            />
          </Field.Root>
          <div>
            <Button
              type="submit"
              // onClick={async () => {
              //   await cookieStore.set({
              //     name: "token", // строка - имя cookie
              //     value: "token-value", // строка - значение cookie
              //     domain: 'localhost'
              //   });
              // }}
              loading={isPending}
            >
              Войти
            </Button>
          </div>
          {state?.message && <Text color="red.500">{state.message}</Text>}
        </Flex>
      </Flex>
    </form>
  );
};
