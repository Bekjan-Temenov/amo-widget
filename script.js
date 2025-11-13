define(["jquery"], function ($) {
  return function () {
    const self = this;

    let style =
      '\
		<style id="copy-lead-style">\
			.js-copy-lead {\
				background: #4A90E2;\
				border-radius: 4px;\
			}\
			.js-copy-lead .card-widgets__widget__caption__logo {\
				color: #FFFFFF;\
				font-weight: 600;\
				display: block;\
				transform: translate(20px, 12px);\
				height: 0;\
				margin-left: 0;\
				padding: 0;\
			}\
			.js-copy-lead .card-widgets__widget__caption__logo_min {\
				color: #FFFFFF;\
				font-weight: 600;\
				display: block;\
				transform: translate(17px, 12px);\
				width: 0;\
				padding: 0;\
			}\
			.copy-lead {\
				padding: 0;\
				background: #ffffff;\
			}\
			.copy-lead__quick-action {\
				padding: 16px;\
				background: #f7f9fc;\
				border-bottom: 2px solid #e8eef5;\
			}\
			.copy-lead__quick-btn {\
				width: 100%;\
				padding: 16px;\
				background: #4A90E2;\
				color: white;\
				border: none;\
				border-radius: 6px;\
				font-size: 15px;\
				font-weight: 600;\
				cursor: pointer;\
				transition: all 0.2s;\
				display: flex;\
				align-items: center;\
				justify-content: center;\
				gap: 8px;\
			}\
			.copy-lead__quick-btn:hover {\
				background: #357ABD;\
			}\
			.copy-lead__quick-btn:active {\
				transform: scale(0.98);\
			}\
			.copy-lead__quick-btn_disabled {\
				background: #cbd5e0;\
				cursor: not-allowed;\
			}\
			.copy-lead__quick-btn_disabled:hover {\
				background: #cbd5e0;\
			}\
			.copy-lead__advanced {\
				padding: 16px;\
				display: none;\
			}\
			.copy-lead__advanced.active {\
				display: block;\
			}\
			.copy-lead__toggle {\
				text-align: center;\
				padding: 12px;\
				color: #4A90E2;\
				font-size: 13px;\
				cursor: pointer;\
				border-bottom: 1px solid #e8eef5;\
				transition: background 0.2s;\
			}\
			.copy-lead__toggle:hover {\
				background: #f7f9fc;\
			}\
			.copy-lead__field {\
				margin-bottom: 16px;\
			}\
			.copy-lead__label {\
				display: flex;\
				align-items: center;\
				font-size: 13px;\
				font-weight: 600;\
				color: #2d3748;\
				margin-bottom: 8px;\
			}\
			.copy-lead__label-icon {\
				margin-right: 6px;\
				font-size: 14px;\
			}\
			.copy-lead__options {\
				background: #f7f9fc;\
				border-radius: 6px;\
				padding: 12px;\
				margin-bottom: 16px;\
			}\
			.copy-lead__checkbox {\
				display: flex;\
				align-items: center;\
				padding: 8px 0;\
				cursor: pointer;\
				user-select: none;\
			}\
			.copy-lead__checkbox input {\
				margin-right: 8px;\
				cursor: pointer;\
				width: 16px;\
				height: 16px;\
			}\
			.copy-lead__checkbox-label {\
				font-size: 13px;\
				color: #2d3748;\
				flex: 1;\
			}\
			.copy-lead__checkbox-hint {\
				font-size: 11px;\
				color: #718096;\
				margin-left: 24px;\
				margin-top: 2px;\
			}\
			.copy-lead__status {\
				padding: 12px 16px;\
				text-align: center;\
				font-size: 13px;\
				border-top: 1px solid #e8eef5;\
			}\
			.copy-lead__status_loading {\
				background: #fffbeb;\
				color: #92400e;\
			}\
			.copy-lead__status_success {\
				background: #ecfdf5;\
				color: #065f46;\
			}\
			.copy-lead__status_error {\
				background: #fef2f2;\
				color: #991b1b;\
			}\
			.copy-lead__progress {\
				height: 3px;\
				background: #e8eef5;\
				position: relative;\
				overflow: hidden;\
			}\
			.copy-lead__progress-bar {\
				height: 100%;\
				background: #4A90E2;\
				width: 0;\
				transition: width 0.3s ease;\
			}\
			.copy-lead__preview {\
				background: #f7f9fc;\
				border-radius: 6px;\
				padding: 12px;\
				margin-bottom: 16px;\
				font-size: 12px;\
			}\
			.copy-lead__preview-title {\
				font-weight: 600;\
				color: #2d3748;\
				margin-bottom: 8px;\
			}\
			.copy-lead__preview-item {\
				display: flex;\
				padding: 6px 0;\
				border-bottom: 1px solid #e8eef5;\
			}\
			.copy-lead__preview-item:last-child {\
				border-bottom: none;\
			}\
			.copy-lead__preview-key {\
				color: #718096;\
				min-width: 100px;\
			}\
			.copy-lead__preview-value {\
				color: #2d3748;\
				font-weight: 500;\
			}\
			.copy-lead__hint {\
				font-size: 12px;\
				color: #718096;\
				padding: 8px 12px;\
				background: #f7f9fc;\
				border-left: 3px solid #4A90E2;\
				margin-bottom: 16px;\
			}\
			.copy-lead__stats-mini {\
				display: flex;\
				gap: 8px;\
				padding: 8px 16px;\
				background: #f7f9fc;\
				border-top: 1px solid #e8eef5;\
				font-size: 11px;\
			}\
			.copy-lead__stat-mini {\
				flex: 1;\
				text-align: center;\
				padding: 6px;\
				background: white;\
				border-radius: 4px;\
			}\
			.copy-lead__stat-mini-value {\
				display: block;\
				font-weight: 700;\
				color: #4A90E2;\
				font-size: 16px;\
			}\
			.copy-lead__stat-mini-label {\
				color: #718096;\
				font-size: 10px;\
			}\
			@keyframes spin {\
				to { transform: rotate(360deg); }\
			}\
			.copy-lead__spinner {\
				display: inline-block;\
				animation: spin 1s linear infinite;\
			}\
		</style>';

    function replaceTextSelectButton(elem, text) {
      $(elem).find(".control--select--button-inner").text(text);
    }

    // Статистика
    let copiesCount = parseInt(
      localStorage.getItem("amocrm_copies_count") || "0"
    );
    let totalSaved = parseInt(
      localStorage.getItem("amocrm_total_saved") || "0"
    );

    function updateStats() {
      $(".copy-lead__stat-mini-value.copies").text(copiesCount);
      $(".copy-lead__stat-mini-value.saved").text(
        Math.round(totalSaved / 60) + " мин"
      );
    }

    function updateProgress(percent) {
      $(".copy-lead__progress-bar").css("width", percent + "%");
    }

    function showStatus(type, message) {
      $(".copy-lead__status")
        .removeClass(
          "copy-lead__status_loading copy-lead__status_success copy-lead__status_error"
        )
        .addClass("copy-lead__status_" + type)
        .html(message)
        .show();
    }

    // Основная функция копирования
    function copyLead(leadId, options) {
      let originalLead = null;
      let startTime = Date.now();

      showStatus(
        "loading",
        '<span class="copy-lead__spinner">⏳</span> Получение данных сделки...'
      );
      updateProgress(10);

      // Шаг 1: Получаем данные
      $.ajax({
        method: "GET",
        url:
          "/api/v4/leads/" +
          leadId +
          "?with=contacts,companies,catalog_elements",
        dataType: "json",
        error: function (xhr) {
          console.error("Ошибка:", xhr);
          showStatus("error", "❌ Не удалось получить данные сделки");
          updateProgress(0);
        },
        success: function (leadData) {
          originalLead = leadData;
          console.log("Получены данные:", originalLead);
          updateProgress(30);

          showStatus(
            "loading",
            '<span class="copy-lead__spinner">⏳</span> Создание копии...'
          );

          // Формируем данные новой сделки
          let newLeadData = [
            {
              name: options.keepName
                ? originalLead.name
                : originalLead.name + " (Копия)",
              pipeline_id: options.pipelineId,
              status_id: options.statusId,
            },
          ];

          // Копируем бюджет
          if (options.copyPrice && originalLead.price) {
            newLeadData[0].price = originalLead.price;
          }

          // Копируем ответственного
          if (options.copyResponsible && originalLead.responsible_user_id) {
            newLeadData[0].responsible_user_id =
              originalLead.responsible_user_id;
          }

          // Копируем кастомные поля
          if (options.copyFields && originalLead.custom_fields_values) {
            newLeadData[0].custom_fields_values =
              originalLead.custom_fields_values.map((field) => ({
                field_id: field.field_id,
                values: field.values,
              }));
          }

          // Копируем теги
          if (options.copyTags && originalLead._embedded?.tags) {
            newLeadData[0]._embedded = {
              tags: originalLead._embedded.tags.map((tag) => ({
                name: tag.name,
              })),
            };
          }

          console.log("Создаем сделку:", newLeadData);
          updateProgress(50);

          // Создаем сделку
          $.ajax({
            method: "POST",
            url: "/api/v4/leads",
            dataType: "json",
            contentType: "application/json",
            data: JSON.stringify(newLeadData),
            error: function (xhr) {
              console.error("Ошибка создания:", xhr);
              showStatus(
                "error",
                "❌ Не удалось создать сделку: " +
                  (xhr.responseJSON?.title || "Неизвестная ошибка")
              );
              updateProgress(0);
            },
            success: function (response) {
              if (!response._embedded?.leads?.[0]?.id) {
                showStatus("error", "❌ Некорректный ответ от API");
                updateProgress(0);
                return;
              }

              let newLeadId = response._embedded.leads[0].id;
              console.log("Создана сделка:", newLeadId);
              updateProgress(70);

              // Собираем связи
              let links = [];

              if (options.copyContacts && originalLead._embedded?.contacts) {
                originalLead._embedded.contacts.forEach((contact) => {
                  links.push({
                    to_entity_id: contact.id,
                    to_entity_type: "contacts",
                    metadata: { is_main: contact.is_main || false },
                  });
                });
              }

              if (options.copyCompanies && originalLead._embedded?.companies) {
                originalLead._embedded.companies.forEach((company) => {
                  links.push({
                    to_entity_id: company.id,
                    to_entity_type: "companies",
                  });
                });
              }

              if (links.length > 0) {
                showStatus(
                  "loading",
                  '<span class="copy-lead__spinner">⏳</span> Привязка связей...'
                );

                $.ajax({
                  method: "POST",
                  url: "/api/v4/leads/" + newLeadId + "/link",
                  dataType: "json",
                  contentType: "application/json",
                  data: JSON.stringify(links),
                  complete: function () {
                    finishCopy(newLeadId, startTime, links.length);
                  },
                });
              } else {
                finishCopy(newLeadId, startTime, 0);
              }
            },
          });
        },
      });
    }

    function finishCopy(newLeadId, startTime, linksCount) {
      updateProgress(100);

      let timeSaved = Math.round((Date.now() - startTime) / 1000);
      copiesCount++;
      totalSaved += timeSaved;
      localStorage.setItem("amocrm_copies_count", copiesCount);
      localStorage.setItem("amocrm_total_saved", totalSaved);
      updateStats();

      showStatus(
        "success",
        "✅ Готово! Скопировано за " +
          timeSaved +
          " сек. " +
          (linksCount > 0 ? "(+" + linksCount + " связей)" : "")
      );

      setTimeout(function () {
        window.location.href = "/leads/detail/" + newLeadId;
      }, 1200);
    }

    // Быстрое копирование в ту же воронку
    function quickCopy(leadId) {
      let currentLead = APP.data.current_card;
      copyLead(leadId, {
        pipelineId: currentLead.pipeline_id,
        statusId: currentLead.status_id,
        keepName: false,
        copyPrice: true,
        copyFields: true,
        copyTags: true,
        copyContacts: true,
        copyCompanies: true,
        copyResponsible: true,
      });
    }

    this.callbacks = {
      render: function () {
        if ($("#copy-lead-style").length == 0) $("head").append(style);

        self.render_template({
          caption: {
            class_name: "js-copy-lead",
            html: "",
          },
          body: "",
          render:
            '\
					<div class="copy-lead">\
						<div class="copy-lead__quick-action">\
							<button class="copy-lead__quick-btn" id="quick-copy-btn">\
								<span>⚡</span>\
								<span>Быстрое копирование</span>\
							</button>\
						</div>\
						\
						<div class="copy-lead__toggle" id="toggle-advanced">\
							▼ Настроить параметры копирования\
						</div>\
						\
						<div class="copy-lead__advanced" id="advanced-options">\
							<div class="copy-lead__hint">\
								💡 Настройте, что именно нужно скопировать\
							</div>\
							\
							<div class="copy-lead__field">\
								<label class="copy-lead__label">\
									<span class="copy-lead__label-icon">📍</span>\
									<span>Воронка и этап</span>\
								</label>\
								<div class="control--select linked-form__select select-pipeline">\
									<ul class="custom-scroll control--select--list">\
										<li data-value="" class="control--select--list--item control--select--list--item-selected">\
											<span class="control--select--list--item-inner">Выбрать воронку</span>\
										</li>\
									</ul>\
									<button class="control--select--button" type="button" style="border-bottom-width: 1px; background-color: #fff;">\
										<span class="control--select--button-inner">Выбрать воронку</span>\
									</button>\
									<input type="hidden" class="control--select--input" name="select-pipeline" value="">\
								</div>\
							</div>\
							\
							<div class="copy-lead__options">\
								<div class="copy-lead__checkbox">\
									<input type="checkbox" id="copy-price" checked>\
									<label class="copy-lead__checkbox-label" for="copy-price">💰 Копировать бюджет</label>\
								</div>\
								<div class="copy-lead__checkbox">\
									<input type="checkbox" id="copy-fields" checked>\
									<label class="copy-lead__checkbox-label" for="copy-fields">📝 Копировать кастомные поля</label>\
								</div>\
								<div class="copy-lead__checkbox">\
									<input type="checkbox" id="copy-tags" checked>\
									<label class="copy-lead__checkbox-label" for="copy-tags">🏷️ Копировать теги</label>\
								</div>\
								<div class="copy-lead__checkbox">\
									<input type="checkbox" id="copy-contacts" checked>\
									<label class="copy-lead__checkbox-label" for="copy-contacts">👤 Копировать контакты</label>\
								</div>\
								<div class="copy-lead__checkbox">\
									<input type="checkbox" id="copy-companies" checked>\
									<label class="copy-lead__checkbox-label" for="copy-companies">🏢 Копировать компании</label>\
								</div>\
								<div class="copy-lead__checkbox">\
									<input type="checkbox" id="copy-responsible" checked>\
									<label class="copy-lead__checkbox-label" for="copy-responsible">👨‍💼 Копировать ответственного</label>\
								</div>\
								<div class="copy-lead__checkbox">\
									<input type="checkbox" id="keep-name">\
									<label class="copy-lead__checkbox-label" for="keep-name">✏️ Оставить оригинальное название</label>\
								</div>\
								<div class="copy-lead__checkbox-hint">По умолчанию добавляется "(Копия)"</div>\
							</div>\
							\
							<button class="copy-lead__quick-btn copy-lead__quick-btn_disabled" id="custom-copy-btn">\
								<span>📋</span>\
								<span>Скопировать с настройками</span>\
							</button>\
						</div>\
						\
						<div class="copy-lead__progress">\
							<div class="copy-lead__progress-bar"></div>\
						</div>\
						\
						<div class="copy-lead__status" style="display:none;"></div>\
						\
						<div class="copy-lead__stats-mini">\
							<div class="copy-lead__stat-mini">\
								<span class="copy-lead__stat-mini-value copies">0</span>\
								<span class="copy-lead__stat-mini-label">Копий</span>\
							</div>\
							<div class="copy-lead__stat-mini">\
								<span class="copy-lead__stat-mini-value saved">0 мин</span>\
								<span class="copy-lead__stat-mini-label">Сэкономлено</span>\
							</div>\
						</div>\
					</div>',
        });

        updateStats();

        let pipelines = {};
        let statuses;

        $.ajax({
          method: "GET",
          url: "/api/v4/leads/pipelines",
          dataType: "json",
          success: function (data) {
            data._embedded.pipelines.forEach((item) => {
              pipelines[item.id] = {
                name: item.name,
                statuses: {},
              };
              item._embedded.statuses.forEach((status) => {
                if (status.name.replace(/\s/g, "") != "Неразобранное") {
                  pipelines[item.id].statuses[status.id] = status.name;
                }
              });
            });

            for (let id in pipelines) {
              $(
                '<li data-value="' +
                  id +
                  '" class="control--select--list--item"><span class="control--select--list--item-inner">' +
                  pipelines[id].name +
                  "</span></li>"
              ).appendTo(".copy-lead .select-pipeline .custom-scroll");
            }
          },
        });

        // Быстрое копирование
        $("#quick-copy-btn").on("click", function () {
          if ($(this).hasClass("copy-lead__quick-btn_disabled")) return;
          $(this).addClass("copy-lead__quick-btn_disabled");
          quickCopy(APP.data.current_card.id);
        });

        // Переключение расширенных опций
        $("#toggle-advanced").on("click", function () {
          $("#advanced-options").toggleClass("active");
          $(this).html(
            $("#advanced-options").hasClass("active")
              ? "▲ Скрыть параметры"
              : "▼ Настроить параметры копирования"
          );
        });

        // Выбор воронки
        $('[name="select-pipeline"]').on("change", function () {
          let pipeline_id = $(this).val();
          if (pipeline_id != "") {
            if ($(".copy-lead .select-status").length == 0) {
              $(".copy-lead .select-pipeline").parent().after(
                '\
							<div class="copy-lead__field copy-lead__field-status">\
								<label class="copy-lead__label">\
									<span class="copy-lead__label-icon">🎯</span>\
									<span>Этап</span>\
								</label>\
								<div class="control--select linked-form__select select-status">\
									<ul class="custom-scroll control--select--list">\
										<li data-value="" class="control--select--list--item control--select--list--item-selected">\
											<span class="control--select--list--item-inner">Выбрать этап</span>\
										</li>\
									</ul>\
									<button class="control--select--button" type="button" style="border-bottom-width: 1px; background-color: #fff;">\
										<span class="control--select--button-inner">Выбрать этап</span>\
									</button>\
									<input type="hidden" class="control--select--input" name="select-status" value="">\
								</div>\
							</div>'
              );
            }

            $(
              ".copy-lead .select-status .control--select--list--item:not(:first-child)"
            ).remove();
            $('[name="select-status"]').val("");
            replaceTextSelectButton(
              ".copy-lead .select-status",
              "Выбрать этап"
            );

            statuses = pipelines[pipeline_id].statuses;
            for (let id in statuses) {
              $(
                '<li data-value="' +
                  id +
                  '" class="control--select--list--item"><span class="control--select--list--item-inner">' +
                  statuses[id] +
                  "</span></li>"
              ).appendTo(".copy-lead .select-status .custom-scroll");
            }

            replaceTextSelectButton(
              ".copy-lead .select-pipeline",
              pipelines[pipeline_id].name
            );
          } else {
            $(".copy-lead__field-status").remove();
          }
          $("#custom-copy-btn").addClass("copy-lead__quick-btn_disabled");
        });

        // Выбор этапа
        $(document).on("change", '[name="select-status"]', function () {
          let status_id = $(this).val();
          if (status_id) {
            replaceTextSelectButton(
              ".copy-lead .select-status",
              statuses[status_id]
            );
            $("#custom-copy-btn").removeClass("copy-lead__quick-btn_disabled");
          } else {
            replaceTextSelectButton(
              ".copy-lead .select-status",
              "Выбрать этап"
            );
            $("#custom-copy-btn").addClass("copy-lead__quick-btn_disabled");
          }
        });

        // Кастомное копирование
        $("#custom-copy-btn").on("click", function () {
          if ($(this).hasClass("copy-lead__quick-btn_disabled")) return;

          let options = {
            pipelineId: Number($('[name="select-pipeline"]').val()),
            statusId: Number($('[name="select-status"]').val()),
            keepName: $("#keep-name").is(":checked"),
            copyPrice: $("#copy-price").is(":checked"),
            copyFields: $("#copy-fields").is(":checked"),
            copyTags: $("#copy-tags").is(":checked"),
            copyContacts: $("#copy-contacts").is(":checked"),
            copyCompanies: $("#copy-companies").is(":checked"),
            copyResponsible: $("#copy-responsible").is(":checked"),
          };

          $(this).addClass("copy-lead__quick-btn_disabled");
          $("#quick-copy-btn").addClass("copy-lead__quick-btn_disabled");

          copyLead(APP.data.current_card.id, options);
        });

        $(".js-copy-lead img").remove();
        $(".js-copy-lead span").first().after(
          '\
					<span class="card-widgets__widget__caption__logo">⚡ Копирование</span>\
					<span class="card-widgets__widget__caption__logo_min">⚡</span>\
				'
        );

        setInterval(() => {
          if ($(".card-widgets.js-widgets-active").length > 0) {
            $(".js-copy-lead .card-widgets__widget__caption__logo").show();
            $(".js-copy-lead .card-widgets__widget__caption__logo_min").hide();
          } else {
            $(".js-copy-lead .card-widgets__widget__caption__logo").hide();
            $(".js-copy-lead .card-widgets__widget__caption__logo_min").show();
          }
        }, 100);

        $(".copy-lead").parent().css("background-color", "#fff");
        return true;
      },
      init: function () {
        return true;
      },
      bind_actions: function () {
        return true;
      },
      settings: function () {
        return true;
      },
      onSave: function () {
        return true;
      },
      destroy: function () {},
      advancedSettings: function () {
        return true;
      },
      contacts: {
        selected: function () {},
      },
      leads: {
        selected: function () {},
      },
      tasks: {
        selected: function () {},
      },
    };

    return this;
  };
});
