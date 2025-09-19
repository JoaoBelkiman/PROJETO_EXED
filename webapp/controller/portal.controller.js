sap.ui.define([
	"sap/ui/model/json/JSONModel",
	"sap/ui/core/mvc/Controller",
	"sap/m/Button",
	"sap/m/Dialog",
	"sap/m/MessageToast",
	"sap/m/Text",
    'sap/m/MessageBox',
	'sap/ui/model/json/JSONModel',
	'sap/ui/model/odata/v2/ODataModel',
	"sap/ui/core/Fragment"
], function (JSONModel, Controller, Button, Dialog, MessageToast, Text, Fragment) {
	"use strict";
	return Controller.extend("portaldho.controller.portal.controller", {
		_mFragments: {},
        // Funções Relacionadas ao Conteúdo do Usuário Logado
		onInit: function () {
			     
            let numeroPessoalUsuarioLogado = "00000001";
            let oView = this.getView();
            let oModelUsuarioLogado = new JSONModel(); // Instância vazia do objeto que irá receber os dados do usuário
            let oModelRequisicao = this.getOwnerComponent().getModel();

            // Método read
            oModelRequisicao.read(`/ZI_DADOS_PESSOAISSet(NumPessoal='${numeroPessoalUsuarioLogado}')`, {
                success: (oData, response) => {
                    oModelUsuarioLogado.setData(response.data);
                    oView.setModel(oModelUsuarioLogado, "usuarioLogado");
                },
                error: (oError) => {
                    console.error("Erro ao obter os dados:", oError);
                }
            });
		},
		onItemSelect: function (oEvent) {
            const oItem = oEvent.getParameter("item");
            const sKey = oItem.getKey(); // Pega a key que definimos no XML (ex: "0002")
            
            this.loadAndDisplayFragment(sKey);
        },
		loadAndDisplayFragment: function(sFragmentName) {
            const oNavContainer = this.byId("navContainer");

            // Padroniza o nome do fragment (ex: "0002" vira "DadosPessoais")
            // Você precisa criar uma lógica para mapear a key para o nome do arquivo.
            // Exemplo simples:
            let sMappedFragmentName = "";
            if (sFragmentName === "0001") {
                sMappedFragmentName = "DadosPessoais";
            } else if (sFragmentName === "0006") {
                sMappedFragmentName = "Endereco";
            } else {
                sMappedFragmentName = "Default"; // Um fragment padrão para itens não mapeados
            }
            
            // Verifica se o fragment já foi carregado para não recarregá-lo desnecessariamente
            if (!this._mFragments[sMappedFragmentName]) {
                const sFragmentPath = "portaldho.fragments." + sMappedFragmentName;
                Fragment.load({
                    name: sFragmentPath,
                    controller: this // O fragment usará este controller
                }).then(function (oFragment) {
                    this._mFragments[sMappedFragmentName] = oFragment;
                    oNavContainer.addPage(oFragment); // Adiciona a 'página' ao container
                    oNavContainer.to(oFragment.getId()); // Navega para a 'página' recém-adicionada
                }.bind(this));
            } else {
                // Se o fragment já existe, apenas navega para ele
                const oFragment = this._mFragments[sMappedFragmentName];
                oNavContainer.to(oFragment.getId());
            }
        }

	});	
});
