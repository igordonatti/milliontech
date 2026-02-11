import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SaveIcon from "@mui/icons-material/Save";
import { useNavigate, useParams } from "react-router-dom";
import { createClient, getClientById, updateClient } from "../services/clientService";

type FormState = {
  name: string;
  email: string;
  phone: string;
  address: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  address: "",
};

export function ClientFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = useMemo(() => Boolean(id), [id]);

  const [form, setForm] = useState<FormState>(initialState);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    const loadClient = async () => {
      setLoading(true);
      setError("");
      try {
        const client = await getClientById(id);
        setForm({
          name: client.name || "",
          email: client.email || "",
          phone: client.phone || "",
          address: client.address || "",
        });
      } catch {
        setError("Nao foi possivel carregar os dados do cliente.");
      } finally {
        setLoading(false);
      }
    };

    void loadClient();
  }, [id]);

  const handleChange =
    (field: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");

    if (!form.name || !form.email) {
      setError("Nome e e-mail sao obrigatorios.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: form.name,
        email: form.email,
        phone: form.phone || undefined,
        address: form.address || undefined,
      };

      if (id) {
        await updateClient(id, payload);
      } else {
        await createClient(payload);
      }

      navigate("/clients", { replace: true });
    } catch {
      setError("Nao foi possivel salvar o cliente.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" py={6}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Card>
      <CardContent>
        <Stack spacing={3}>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Typography variant="h5">
              {isEdit ? "Editar cliente" : "Cadastro de cliente"}
            </Typography>
            <Button
              variant="outlined"
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate("/clients")}
            >
              Voltar
            </Button>
          </Stack>

          {error ? <Alert severity="error">{error}</Alert> : null}

          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                label="Nome"
                value={form.name}
                onChange={handleChange("name")}
                required
                fullWidth
              />
              <TextField
                label="E-mail"
                type="email"
                value={form.email}
                onChange={handleChange("email")}
                required
                fullWidth
              />
              <TextField
                label="Telefone"
                value={form.phone}
                onChange={handleChange("phone")}
                fullWidth
              />
              <TextField
                label="Endereco"
                value={form.address}
                onChange={handleChange("address")}
                fullWidth
              />

              <Box>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<SaveIcon />}
                  disabled={saving}
                >
                  {saving ? "Salvando..." : "Salvar"}
                </Button>
              </Box>
            </Stack>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}
