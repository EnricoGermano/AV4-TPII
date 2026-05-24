export const NomeAcomodacao = {
    SolteiroSimples: "Acomodação simples para solteiro(a)",
    CasalSimples: "Acomodação simples para casal",
    FamiliaSimples: "Acomodação para família com até duas crianças",
    FamiliaMais: "Acomodação para família com até cinco crianças",
    SolteiroMais: "Acomodação com garagem para solteiro(a)",
    FamiliaSuper: "Acomodação para até duas famílias, casal e três crianças cada",
    SuiteGerson: "Suite Gerson",
} as const;
export type NomeAcomodacaoKey = keyof typeof NomeAcomodacao;

export const TipoDocumento = {
    CPF: "CPF",
    RG: "RG",
    Passaporte: "Passaporte",
} as const;
export type TipoDocumentoKey = keyof typeof TipoDocumento;

export interface Documento {
    id: string;
    tipo: TipoDocumentoKey;
    numero: string;
    dataExpedicao: string;
}

export interface Telefone {
    ddd: string;
    numero: string;
}

export interface Endereco {
    rua: string;
    cidade: string;
    estado: string;
    pais: string;
    codigoPostal: string;
}

export interface Cliente {
    id: string;
    nome: string;
    nomeSocial: string;
    dataNascimento: string;
    dataCadastro: string;
    telefones: Telefone[];
    endereco?: Endereco;
    documentos: Documento[];
    titularId?: string;
}

export interface Acomodacao {
    id: string;
    nome: NomeAcomodacaoKey;
    camaSolteiro: number;
    camaCasal: number;
    suite: boolean;
    climatizacao: boolean;
    garagem: boolean;
}

export interface Hospedagem {
    id: string;
    clienteId: string;
    acomodacaoId: string;
    dataEntrada: string;
}