import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { deleteClient, listClients } from "../services/clientService";
import type { Client } from "../types/client";

export function ClientsListPage() {
  const navigate = useNavigate();
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadData = async () => {
    setError("");
    setLoading(true);
    try {
      const data = await listClients();
      setClients(data);
    } catch {
      setError("Nao foi possivel carregar os clientes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  const hasClients = useMemo(() => clients.length > 0, [clients]);

  const handleGeneratePdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Lista de Clientes", 14, 16);

    autoTable(doc, {
      startY: 24,
      head: [["Nome", "E-mail", "Telefone", "Endereco"]],
      body: clients.map((client) => [
        client.name,
        client.email,
        client.phone || "-",
        client.address || "-",
      ]),
    });

    doc.save("clientes.pdf");
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm("Deseja realmente excluir este cliente?");
    if (!confirmed) return;

    setDeletingId(id);
    setError("");
    try {
      await deleteClient(id);
      await loadData();
    } catch {
      setError("Nao foi possivel excluir o cliente.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <Stack spacing={3}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "stretch", sm: "center" }}
        gap={2}
      >
        <Typography variant="h4">Clientes</Typography>

        <Stack direction="row" spacing={1}>
          <Button
            variant="outlined"
            startIcon={<PictureAsPdfIcon />}
            onClick={handleGeneratePdf}
            disabled={!hasClients}
          >
            Gerar PDF
          </Button>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => navigate("/clients/new")}
          >
            Novo cliente
          </Button>
        </Stack>
      </Stack>

      {error ? <Alert severity="error">{error}</Alert> : null}

      {loading ? (
        <Box display="flex" justifyContent="center" py={6}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Nome</TableCell>
                <TableCell>E-mail</TableCell>
                <TableCell>Telefone</TableCell>
                <TableCell>Endereco</TableCell>
                <TableCell align="right">Acoes</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {clients.map((client) => (
                <TableRow key={client.id}>
                  <TableCell>{client.name}</TableCell>
                  <TableCell>{client.email}</TableCell>
                  <TableCell>{client.phone || "-"}</TableCell>
                  <TableCell>{client.address || "-"}</TableCell>
                  <TableCell align="right">
                    <Button
                      size="small"
                      startIcon={<EditIcon />}
                      onClick={() => navigate(`/clients/${client.id}/edit`)}
                    >
                      Editar
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      startIcon={<DeleteIcon />}
                      onClick={() => void handleDelete(client.id)}
                      disabled={deletingId === client.id}
                    >
                      Excluir
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {!hasClients ? (
                <TableRow>
                  <TableCell colSpan={5}>
                    <Typography color="text.secondary">
                      Nenhum cliente cadastrado.
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Stack>
  );
}
